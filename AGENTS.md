# Local Development & Live Previews

## Main checkout (`/home/jnz/openrailwaymap-vector`)
- Hosted on `https://hive-personal.tail1e173a.ts.net:8444` via Docker Compose (`compose.yaml` + local `compose.override.yaml`).
- Edits to `proxy/` static files (`index.html`, `css/`, `js/ui.js`, `image/`, `font/`, `news.html`) reflect immediately on reload.
- Edits to `proxy/js/styles.mjs`, `proxy/js/legend.mjs`, `proxy/js/taginfo.mjs`, `api/features.mjs`, and `features/*.yaml` are rebuilt automatically (~200 ms–1 s) by the `assets` watcher container.
- Edits to `api/` auto-reload via `uvicorn --reload`.
- Edits to `martin/`, `symbols/`, or `proxy/proxy.conf.template` apply after `docker compose restart martin` (or `proxy`).

## Isolated preview from a git worktree
A worktree does **not** affect `:8444` and should **not** start a second PostGIS `db` container. To launch an isolated, hot-reloading preview for your current worktree (reusing the shared `openrailwaymap-vector-db-1` database and automatically picking a free localhost port + Tailscale Serve HTTPS port):

```bash
./scripts/worktree-preview.sh up
# or from anywhere on PATH:
orm-preview up
```

Useful commands from inside a worktree:
- `orm-preview up` — start (or re-verify) the worktree's preview stack and print its Tailscale HTTPS URL.
- `orm-preview status` — list all active worktree preview URLs and ports.
- `orm-preview logs [assets|api|proxy|martin]` — inspect container logs.
- `orm-preview restart martin` — reload `martin/` config or `symbols/` sprites.
- `orm-preview down` — stop/remove containers, volumes, and the Tailscale Serve port when finished.

Notes:
- `worktree-preview.sh` automatically handles `sg docker` if the current shell does not yet have the `docker` group active.
- Run commands that touch Docker or Tailscale outside any network/socket sandbox if blocked.
