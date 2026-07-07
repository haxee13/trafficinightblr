# TrafficInsight

A real-time traffic congestion monitoring dashboard for Bengaluru, featuring a live map, incident tracking, smart alerts, and a route search tool that finds the best way between any two places in the city.

## Key features

- **Route search** — type a "From" and "To" location (with autocomplete) and get a set of alternative routes with live ETA, distance, and congestion level, drawn on the map.
- **Live congestion map** — a heatmap of known traffic hotspots that update on a simulated interval.
- **Incident feed** — accidents, roadworks, and diversions shown as a live feed and, in the Authority view, a filterable table.
- **Smart alerts** — pop-up banners for new incidents, severe congestion, and general traffic updates.
- **School & college zone overlay** and a **City Analytics** panel with charts (24h volume, incident breakdown, congestion trend).
- **Commuter / Authority views** — toggle between a driver-focused layout and an operations-focused layout.

## Technologies used

- Plain HTML/CSS/JavaScript (no build step)
- [Leaflet](https://leafletjs.com/) + `leaflet.heat` for the map and heatmap layer
- [Chart.js](https://www.chartjs.org/) for the analytics charts
- Data is generated client-side by a simulation layer (`js/data.js`) — there is no backend in this version.

## Running locally

This is a static site with no build step. Serve the project root with any static file server, for example:

```bash
npx serve .
```

or with the Netlify CLI:

```bash
netlify dev
```

Then open the printed local URL in your browser.
