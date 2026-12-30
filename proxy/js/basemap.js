/**
 * Built-in background map, drawn from the OpenStreetMap vector tiles (Shortbread schema).
 *
 * The background only gives orientation: terrain, water, settlements and roads. It leaves out railways, stations and
 * points of interest, because the railway layers on top draw those.
 *
 * Schema: https://shortbread-tiles.org/schema/1.0/
 */
const basemapPalettes = {
  light: {
    land: '#f3f5f3',
    settlement: '#e8eaec',
    industrial: '#e4e5ea',
    forest: '#dfe9dc',
    green: '#e9f0e4',
    water: '#c5d9e6',
    waterText: '#5f8aa5',
    building: '#dcdfe3',
    roadMinor: '#ffffff',
    roadMajor: '#ffffff',
    roadCasing: '#d5d9de',
    boundary: '#a3acba',
    label: '#7b8697',
    halo: '#f3f5f3',
  },
  dark: {
    land: '#2d3849',
    settlement: '#364255',
    industrial: '#394457',
    forest: '#2c4045',
    green: '#304349',
    water: '#1d4a68',
    waterText: '#8dbad6',
    building: '#435066',
    roadMinor: '#465469',
    roadMajor: '#526279',
    roadCasing: '#2d3849',
    boundary: '#7988a1',
    label: '#a9b5c8',
    halo: '#2d3849',
  },
};

const basemapFont = ['Barlow-Semi-Condensed-Medium', 'Noto-Sans-Regular', 'Arial', 'sans-serif'];

function basemapLabel(language) {
  // The tiles only have localized names in these languages
  const localized = String(language ?? '')
    .split(',')
    .map(it => it.trim())
    .find(it => it === 'de' || it === 'en');

  return ['coalesce', ...(localized ? [['get', `name_${localized}`]] : []), ['get', 'name']];
}

// Places that usually share their name with a station, and would show twice next to the station labels
const basemapPlaceLayers = ['cities', 'towns', 'villages'];

/**
 * @param theme light or dark
 * @param language comma separated language codes, or null for local names
 * @param showPlaces whether to label places at the zoom levels where the railway layers can label stations
 */
function basemapStyle(theme, language, showPlaces) {
  const palette = basemapPalettes[theme] ?? basemapPalettes.light;
  const name = basemapLabel(language);
  const kind = (...kinds) => ['in', ['get', 'kind'], ['literal', kinds]];
  const width = (...stops) => ['interpolate', ['exponential', 1.5], ['zoom'], ...stops];

  const fill = (id, sourceLayer, color, filter, extra = {}) => ({
    id,
    type: 'fill',
    source: 'osm',
    'source-layer': sourceLayer,
    ...(filter ? { filter } : {}),
    ...extra,
    paint: { 'fill-color': color, ...extra.paint },
  });

  const road = (id, kinds, minzoom, color, lineWidth) => ({
    id,
    type: 'line',
    source: 'osm',
    'source-layer': 'streets',
    minzoom,
    filter: ['all',
      ['!', ['coalesce', ['get', 'rail'], false]],
      ['!', ['coalesce', ['get', 'tunnel'], false]],
      kind(...kinds),
    ],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': color, 'line-width': lineWidth },
  });

  const label = (id, sourceLayer, minzoom, maxzoom, filter, size, color, layout = {}) => ({
    id,
    type: 'symbol',
    source: 'osm',
    'source-layer': sourceLayer,
    minzoom,
    maxzoom,
    filter,
    layout: {
      'text-field': name,
      'text-font': basemapFont,
      'text-size': size,
      'text-max-width': 7,
      'text-padding': 12,
      ...layout,
    },
    paint: { 'text-color': color, 'text-halo-color': palette.halo, 'text-halo-width': 1.25 },
  });

  const cityKinds = ['city', 'state_capital', 'capital'];
  const citySize = ['interpolate', ['linear'], ['zoom'], 5, 13, 11, 17];
  const byPopulation = {
    visibility: showPlaces ? 'visible' : 'none',
    'symbol-sort-key': ['-', 0, ['coalesce', ['get', 'population'], 0]],
  };

  const fontFace = (file, unicodeRange) => [{ url: `${location.origin}/font/${file}`, 'unicode-range': unicodeRange }];

  return {
    version: 8,
    name: 'OpenRailwayMap background',
    'font-faces': {
      'Barlow-Semi-Condensed-Medium': fontFace('BarlowSemiCondensed-Medium.woff2', ['U+0020-007E', 'U+00A0-0113', 'U+0116-012B', 'U+0139-013E', 'U+0140-0148', 'U+0150-017E', 'U+0218-021B', 'U+1EA0-1EF9', 'U+2013-2014', 'U+2019']),
      'Noto-Sans-Regular': fontFace('NotoSans-Regular.ttf', ['U+0020-052F']),
    },
    sources: {
      osm: {
        type: 'vector',
        tiles: ['https://vector.openstreetmap.org/shortbread_v1/{z}/{x}/{y}.mvt'],
        minzoom: 0,
        maxzoom: 14,
      },
    },
    layers: [
      { id: 'land', type: 'background', paint: { 'background-color': palette.land } },
      fill('settlement', 'land', palette.settlement, kind('residential', 'commercial', 'retail', 'garages')),
      fill('industrial', 'land', palette.industrial, kind('industrial', 'railway', 'quarry', 'landfill', 'brownfield')),
      fill('green', 'land', palette.green, kind('park', 'garden', 'grass', 'meadow', 'village_green', 'recreation_ground', 'golf_course', 'cemetery', 'allotments', 'vineyard', 'orchard', 'heath', 'scrub')),
      fill('forest', 'land', palette.forest, kind('forest', 'wood')),
      fill('ocean', 'ocean', palette.water),
      fill('lakes', 'water_polygons', palette.water),
      {
        id: 'rivers',
        type: 'line',
        source: 'osm',
        'source-layer': 'water_lines',
        minzoom: 9,
        filter: ['all', kind('river', 'canal', 'stream'), ['!', ['coalesce', ['get', 'tunnel'], false]]],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': palette.water,
          'line-width': width(9, ['match', ['get', 'kind'], 'stream', 0, 1], 18, ['match', ['get', 'kind'], 'stream', 4, 14]),
        },
      },
      fill('buildings', 'buildings', palette.building, undefined, {
        minzoom: 14,
        paint: { 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 14, 0, 15, 1] },
      }),

      road('road_minor', ['residential', 'living_street', 'unclassified', 'pedestrian', 'service'], 13, palette.roadMinor, width(13, 0.6, 16, 5, 20, 40)),
      road('road_medium_casing', ['secondary', 'tertiary'], 10, palette.roadCasing, width(10, 0.8, 14, 4, 16, 8, 20, 54)),
      road('road_major_casing', ['motorway', 'trunk', 'primary'], 6, palette.roadCasing, width(6, 0.6, 10, 2.2, 14, 6, 16, 11, 20, 66)),
      road('road_medium', ['secondary', 'tertiary'], 12, palette.roadMajor, width(12, 0.8, 14, 2.6, 16, 6.5, 20, 50)),
      road('road_major', ['motorway', 'trunk', 'primary'], 10, palette.roadMajor, width(10, 1, 14, 4.4, 16, 9, 20, 62)),

      {
        id: 'boundaries',
        type: 'line',
        source: 'osm',
        'source-layer': 'boundaries',
        filter: ['all', ['<=', ['get', 'admin_level'], 2], ['!', ['coalesce', ['get', 'maritime'], false]]],
        layout: { 'line-join': 'round' },
        paint: {
          'line-color': palette.boundary,
          'line-width': width(2, 0.6, 8, 1.4, 14, 2.4),
          'line-dasharray': [6, 2, 1, 2],
        },
      },

      label('road_labels', 'street_labels', 15, 24, ['!=', ['get', 'name'], null], 12, palette.label, {
        'symbol-placement': 'line',
        'symbol-spacing': 400,
      }),
      label('water_labels', 'water_polygons_labels', 8, 24, ['>', ['coalesce', ['get', 'way_area'], 0], ['step', ['zoom'], 150000000, 10, 20000000, 12, 500000]], 13, palette.waterText),
      label('towns', 'place_labels', 8, 13, kind('town'), 12.5, palette.label, byPopulation),
      label('cities', 'place_labels', 5, 12, kind(...cityKinds), citySize, palette.label, byPopulation),
      label('villages', 'place_labels', 12, 15, kind('village', 'suburb'), 12.5, palette.label, {
        visibility: showPlaces ? 'visible' : 'none',
      }),
      // Stations have no labels yet at these zoom levels
      label('cities_overview', 'place_labels', 4, 5, kind(...cityKinds), 12, palette.label),
      label('countries', 'boundary_labels', 2, 6, ['<=', ['get', 'admin_level'], 2], 13, palette.label),
    ],
  };
}
