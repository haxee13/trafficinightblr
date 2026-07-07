# AGENTS.md

## Architecture

TrafficInsight is a static, client-only site — no bundler, no framework, no backend. All state lives in memory in the browser and is regenerated on each page load by a simulation layer.

- `index.html` — single-page layout: header (logo, search, view toggle), left sidebar (alerts / incident table), map, right sidebar (route search, zone panel, analytics).
- `css/` — plain CSS split by concern: `variables.css` (design tokens), `base.css`, `layout.css`, `components.css`, `map.css`.
- `js/` — one IIFE module per concern, all attached to the global `window.TI` namespace:
  - `utils.js` — formatting, color, and misc helpers (`TI.Utils`).
  - `data.js` — the simulation layer (`TI.Data`): hotspots, incidents, alerts, routes, stats, and the searchable location list. Emits `update` / `incident` / `alert` events that everything else subscribes to.
  - `map.js` — Leaflet map setup (`TI.Map`).
  - `congestion.js` — heatmap layer for hotspots (`TI.Congestion`).
  - `incidents.js` — incident markers, feed, and table rendering (`TI.Incidents`).
  - `alerts.js` — alert banners (`TI.Alerts`).
  - `routes.js` — draws route polylines on the map and renders the route cards list (`TI.Routes`).
  - `zones.js` — school/college zone overlay (`TI.Zones`).
  - `charts.js` — Chart.js wrappers for the Authority analytics panel (`TI.Charts`).
  - `app.js` — wires DOM elements to the modules above; the only file that touches `document.getElementById`.

## Route search

Route search is implemented entirely in `js/data.js` / `js/app.js`, without a real routing/geocoding API:

- `TI.Data` keeps a static list of named locations (`LOCATIONS`, built from the congestion hotspots plus a few landmarks) with lat/lng coordinates.
- `TI.Data.setRoute(originName, destinationName)` looks up both names, and if found, builds three synthetic route variants between them (`buildRoutesBetween` → `buildRouteVariant`): a direct path and two "via" detours through nearby hotspots, each with a distance (haversine-based) and an ETA adjusted by simulated congestion near the route.
- The form in `index.html` (`#routeSearchForm`) uses `<datalist>` for autocomplete against `TI.Data.getLocations()`. On submit, `js/app.js` calls `TI.Data.setRoute(...)`, which re-emits the `update` event so the map and route list refresh, and fits the map bounds to the new origin/destination.

If real-world routing is ever added, swap `buildRoutesBetween` for a call to a routing API (e.g. OSRM, Mapbox Directions) and keep the same return shape (`{ id, name, points, baseTime, distance }`) so the rest of the app needs no changes.

## Conventions

- Each `js/*.js` file defines exactly one `TI.X` module as an IIFE; keep that pattern for new modules.
- No build step — do not introduce bundlers, TypeScript, or npm dependencies unless there's a strong reason; this project is meant to stay a plain static site deployable as-is.
- Coordinates and place data are Bengaluru-specific and hardcoded for the simulation; there is no live traffic data source.
