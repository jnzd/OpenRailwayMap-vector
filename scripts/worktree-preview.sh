#!/usr/bin/env bash
set -euo pipefail

# Re-exec under the docker group when the user is in /etc/group's docker group
# but the current shell hasn't picked up the supplementary group yet.
if ! docker info >/dev/null 2>&1; then
  if [[ -z "${ORM_PREVIEW_SG_REEXEC:-}" ]] && getent group docker 2>/dev/null | grep -qw "$(id -un)"; then
    export ORM_PREVIEW_SG_REEXEC=1
    cmd=$(printf '%q ' "$0" "$@")
    exec sg docker -c "$cmd"
  fi
fi

SCRIPT_PATH="$(readlink -f "$0")"
SCRIPT_DIR="$(dirname "$SCRIPT_PATH")"
COMPOSE_WORKTREE_FILE="${SCRIPT_DIR}/compose.worktree.yaml"
SHARED_DB_HOST="${ORM_SHARED_DB_HOST:-openrailwaymap-vector-db-1}"
SHARED_DB_NETWORK="${ORM_SHARED_DB_NETWORK:-openrailwaymap-vector_default}"
IMAGE_PREFIX="${ORM_IMAGE_PREFIX:-openrailwaymap-vector}"

usage() {
  cat <<'EOF'
Usage: worktree-preview.sh <command> [options]

Commands:
  up [--local-only] [--port PORT] [--ts-port PORT] [WORKTREE_DIR]
      Start (or update) an isolated hot-reloading preview stack for a git worktree,
      reusing the shared PostGIS database and exposing it via Tailscale Serve.
  down [WORKTREE_DIR]
      Stop and remove the preview stack, its volumes, and its Tailscale Serve port.
  status
      List all running worktree preview stacks and their URLs.
  logs [SERVICE]
      Show recent logs (default: all preview services) for the current worktree.
  restart [SERVICE]
      Restart one or all services in the current worktree preview (e.g. martin).
EOF
}

resolve_worktree() {
  local target="${1:-$PWD}"
  if [[ ! -d "$target" ]]; then
    echo "Error: directory not found: $target" >&2
    exit 1
  fi
  local wt_dir
  wt_dir="$(git -C "$target" rev-parse --show-toplevel 2>/dev/null)" || {
    echo "Error: $target is not inside a git repository." >&2
    exit 1
  }
  readlink -f "$wt_dir"
}

resolve_main_repo() {
  local wt_dir="$1"
  local common_dir
  common_dir="$(git -C "$wt_dir" rev-parse --git-common-dir)"
  if [[ "$common_dir" != /* ]]; then
    common_dir="$(cd "$wt_dir/$common_dir" && pwd)"
  fi
  dirname "$(readlink -f "$common_dir")"
}

project_name_for() {
  local wt_dir="$1"
  local base hash slug
  base="$(basename "$wt_dir" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//' | cut -c1-24)"
  hash="$(printf '%s' "$wt_dir" | sha256sum | cut -c1-6)"
  slug="${base:-wt}"
  printf 'orm-%s-%s\n' "$slug" "$hash"
}

find_free_local_port() {
  python3 - <<'PY'
import socket, subprocess

used = set()
try:
    out = subprocess.check_output(
        ["docker", "ps", "-a", "--format", "{{.Ports}} {{.Label \"orm.preview.local_port\"}}"],
        text=True,
    )
    import re
    for m in re.finditer(r":(\d+)->", out):
        used.add(int(m.group(1)))
    for line in out.splitlines():
        parts = line.strip().split()
        if parts and parts[-1].isdigit():
            used.add(int(parts[-1]))
except Exception:
    pass

for port in range(8001, 8100):
    if port in used:
        continue
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        try:
            s.bind(("127.0.0.1", port))
            print(port)
            raise SystemExit(0)
        except OSError:
            continue

raise SystemExit("No free localhost port found in 8001-8099")
PY
}

find_free_ts_port() {
  python3 - <<'PY'
import json, subprocess

used = {443, 8443, 8444}
try:
    raw = subprocess.check_output(["tailscale", "serve", "status", "--json"], text=True, stderr=subprocess.DEVNULL)
    data = json.loads(raw or "{}")
    for k in (data.get("TCP") or {}).keys():
        if str(k).isdigit():
            used.add(int(k))
except Exception:
    pass

try:
    out = subprocess.check_output(
        ["docker", "ps", "-a", "--filter", "label=orm.preview=true", "--format", "{{.Label \"orm.preview.ts_port\"}}"],
        text=True,
    )
    for line in out.splitlines():
        line = line.strip()
        if line.isdigit():
            used.add(int(line))
except Exception:
    pass

for port in range(8445, 8500):
    if port not in used:
        print(port)
        raise SystemExit(0)

raise SystemExit("No free Tailscale HTTPS port found in 8445-8499")
PY
}

detect_tailscale_info() {
  python3 - <<'PY'
import json, subprocess, sys
try:
    raw = subprocess.check_output(["tailscale", "status", "--json"], text=True, stderr=subprocess.DEVNULL)
    d = json.loads(raw)
    dns = d["Self"]["DNSName"].rstrip(".")
    ips = [ip for ip in d["Self"].get("TailscaleIPs", []) if ":" not in ip]
    ip = ips[0] if ips else ""
    print(f"{dns} {ip}")
except Exception:
    sys.exit(1)
PY
}

ensure_shared_db() {
  local main_repo="$1"
  if ! docker inspect -f '{{.State.Running}}' "$SHARED_DB_HOST" 2>/dev/null | grep -qx true; then
    echo "Error: shared PostGIS container '$SHARED_DB_HOST' is not running." >&2
    echo "Start it from the main checkout first: cd \"$main_repo\" && docker compose up -d db" >&2
    exit 1
  fi
  if ! docker network inspect "$SHARED_DB_NETWORK" >/dev/null 2>&1; then
    echo "Error: shared Docker network '$SHARED_DB_NETWORK' not found." >&2
    exit 1
  fi
}

ensure_base_images() {
  local main_repo="$1"
  local missing=()
  for svc in assets martin api proxy; do
    if ! docker image inspect "${IMAGE_PREFIX}-${svc}" >/dev/null 2>&1; then
      missing+=("$svc")
    fi
  done
  if (( ${#missing[@]} > 0 )); then
    echo "Building missing base images (${missing[*]}) from $main_repo..."
    (cd "$main_repo" && docker compose build "${missing[@]}")
  fi
}

get_existing_ports() {
  local project="$1"
  docker ps -a \
    --filter "label=com.docker.compose.project=${project}" \
    --filter "label=orm.preview=true" \
    --format '{{.Label "orm.preview.local_port"}} {{.Label "orm.preview.ts_port"}}' | head -n1
}

cmd_up() {
  local local_only=false
  local requested_local_port=""
  local requested_ts_port=""
  local target_dir=""

  while (( $# > 0 )); do
    case "$1" in
      --local-only) local_only=true; shift ;;
      --port) requested_local_port="${2:?--port requires a value}"; shift 2 ;;
      --ts-port) requested_ts_port="${2:?--ts-port requires a value}"; shift 2 ;;
      -h|--help) usage; exit 0 ;;
      *) target_dir="$1"; shift ;;
    esac
  done

  local wt_dir main_repo project
  wt_dir="$(resolve_worktree "${target_dir:-$PWD}")"
  main_repo="$(resolve_main_repo "$wt_dir")"
  if [[ "$wt_dir" == "$main_repo" ]]; then
    echo "Error: $wt_dir is the main checkout, which is already hosted on :8444 via compose.override.yaml." >&2
    echo "Run this command from inside a git worktree (or pass a worktree path)." >&2
    exit 1
  fi

  ensure_shared_db "$main_repo"
  ensure_base_images "$main_repo"

  project="$(project_name_for "$wt_dir")"

  local existing existing_local="" existing_ts=""
  existing="$(get_existing_ports "$project" || true)"
  if [[ -n "$existing" ]]; then
    read -r existing_local existing_ts <<<"$existing"
  fi

  local local_port="${requested_local_port:-${existing_local:-}}"
  if [[ -z "$local_port" ]]; then
    local_port="$(find_free_local_port)"
  fi

  local ts_host="" ts_ip="" ts_port="" public_protocol="http" public_host="127.0.0.1:${local_port}"
  local valid_referers="none blocked server_names 127.0.0.1"

  if ! $local_only; then
    if read -r ts_host ts_ip < <(detect_tailscale_info); then
      ts_port="${requested_ts_port:-${existing_ts:-}}"
      if [[ -z "$ts_port" ]]; then
        ts_port="$(find_free_ts_port)"
      fi
      public_protocol="https"
      public_host="${ts_host}:${ts_port}"
      valid_referers="none blocked server_names 127.0.0.1 ${ts_host} ${ts_ip}"
    else
      echo "Warning: Tailscale unavailable; falling back to localhost-only preview." >&2
      local_only=true
    fi
  fi

  export ORM_WORKTREE_DIR="$wt_dir"
  export ORM_LOCAL_PORT="$local_port"
  export ORM_TS_PORT="$ts_port"
  export ORM_PUBLIC_PROTOCOL="$public_protocol"
  export ORM_PUBLIC_HOST="$public_host"
  export ORM_VALID_REFERERS="$valid_referers"
  export ORM_SHARED_DB_HOST="$SHARED_DB_HOST"
  export ORM_SHARED_DB_NETWORK="$SHARED_DB_NETWORK"
  export ORM_IMAGE_PREFIX="$IMAGE_PREFIX"

  docker compose -p "$project" \
    -f "$wt_dir/compose.yaml" \
    -f "$COMPOSE_WORKTREE_FILE" \
    up -d --no-build assets martin api proxy

  local ready=false
  for _ in $(seq 1 30); do
    if curl -fsS "http://127.0.0.1:${local_port}/" >/dev/null 2>&1 \
      && curl -fsS "http://127.0.0.1:${local_port}/api/status" >/dev/null 2>&1; then
      ready=true
      break
    fi
    sleep 1
  done

  if ! $ready; then
    echo "Error: preview proxy/API did not become ready on http://127.0.0.1:${local_port}" >&2
    docker compose -p "$project" -f "$wt_dir/compose.yaml" -f "$COMPOSE_WORKTREE_FILE" logs --tail=30 assets api proxy >&2
    exit 1
  fi

  if ! $local_only && [[ -n "$ts_port" ]]; then
    tailscale serve --bg --https="$ts_port" "http://127.0.0.1:${local_port}" >/dev/null
  fi

  echo ""
  echo "Worktree preview is live (with hot reload):"
  if ! $local_only && [[ -n "$ts_port" ]]; then
    echo "  Tailscale URL: https://${ts_host}:${ts_port}"
  fi
  echo "  Local URL:     http://127.0.0.1:${local_port}"
  echo "  Project:       ${project}"
  echo "  Worktree:      ${wt_dir}"
  echo "  Teardown:      orm-preview down"
}

cmd_down() {
  local wt_dir main_repo project
  wt_dir="$(resolve_worktree "${1:-$PWD}")"
  main_repo="$(resolve_main_repo "$wt_dir")"
  if [[ "$wt_dir" == "$main_repo" ]]; then
    echo "Error: refusing to tear down the main checkout from worktree-preview.sh." >&2
    exit 1
  fi

  project="$(project_name_for "$wt_dir")"
  local existing existing_local="" existing_ts=""
  existing="$(get_existing_ports "$project" || true)"
  if [[ -n "$existing" ]]; then
    read -r existing_local existing_ts <<<"$existing"
  fi

  docker compose -p "$project" down -v --remove-orphans

  if [[ -n "$existing_ts" ]] && command -v tailscale >/dev/null 2>&1; then
    tailscale serve --https="$existing_ts" off >/dev/null 2>&1 || true
    echo "Removed Tailscale Serve HTTPS port :${existing_ts}"
  fi

  echo "Stopped and cleaned up preview project '${project}' (${wt_dir})."
}

cmd_status() {
  local rows
  rows="$(docker ps -a \
    --filter "label=orm.preview=true" \
    --format '{{.Label "com.docker.compose.project"}}|{{.Status}}|{{.Label "orm.preview.url"}}|http://127.0.0.1:{{.Label "orm.preview.local_port"}}|{{.Label "orm.preview.worktree"}}')"
  if [[ -z "$rows" ]]; then
    echo "No worktree previews running. (Main checkout is served at https://hive-personal.tail1e173a.ts.net:8444)"
    return 0
  fi
  printf '%-30s %-20s %-48s %-24s %s\n' "PROJECT" "STATUS" "URL" "LOCAL" "WORKTREE"
  while IFS='|' read -r proj st url local_url wt; do
    printf '%-30s %-20s %-48s %-24s %s\n' "$proj" "$st" "$url" "$local_url" "$wt"
  done <<<"$rows"
}

cmd_logs() {
  local wt_dir project
  wt_dir="$(resolve_worktree "$PWD")"
  project="$(project_name_for "$wt_dir")"
  docker compose -p "$project" logs --tail=50 "$@"
}

cmd_restart() {
  local wt_dir project
  wt_dir="$(resolve_worktree "$PWD")"
  project="$(project_name_for "$wt_dir")"
  docker compose -p "$project" restart "$@"
}

case "${1:-}" in
  up) shift; cmd_up "$@" ;;
  down) shift; cmd_down "$@" ;;
  status) shift; cmd_status "$@" ;;
  logs) shift; cmd_logs "$@" ;;
  restart) shift; cmd_restart "$@" ;;
  -h|--help|"") usage ;;
  *) echo "Unknown command: $1" >&2; usage; exit 1 ;;
esac
