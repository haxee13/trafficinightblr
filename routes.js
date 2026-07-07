window.TI = window.TI || {};

TI.Routes = (function() {
  let mapRef = null;
  let routeGroup = null;

  return {
    init: function(map) {
      mapRef = map;
      routeGroup = L.layerGroup().addTo(mapRef);
    },
    update: function(routes) {
      if (!routeGroup) return;
      routeGroup.clearLayers();
      routes.forEach((r, idx) => {
        const line = L.polyline(r.points, {
          color: r.color || '#00e5ff',
          weight: idx === 0 ? 5 : 3,
          opacity: idx === 0 ? 0.9 : 0.5,
          dashArray: idx === 0 ? null : '8 6',
          className: 'route-line'
        });
        line.bindPopup(
          '<div class="popup-content">' +
          '<b>' + r.name + '</b><br>' +
          '<span>ETA: ' + r.currentTime + ' min</span><br>' +
          '<span>Distance: ' + r.distance + ' km</span>' +
          '</div>'
        );
        routeGroup.addLayer(line);
      });
    },
    renderList: function(container, routes) {
      if (!container) return;
      container.innerHTML = '';
      routes.forEach((r, idx) => {
        const card = document.createElement('div');
        card.className = 'route-card glass-card';
        const isBest = idx === 0;
        card.innerHTML =
          '<div class="route-header">' +
            '<h4 class="route-name">' + r.name + '</h4>' +
            '<span class="badge badge-severity-' + r.congestion + '">' + r.congestion.toUpperCase() + '</span>' +
          '</div>' +
          '<div class="route-meta">' +
            '<span>' +
              '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ' +
              r.currentTime + ' min' +
            '</span>' +
            '<span>' +
              '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> ' +
              r.distance + ' km' +
            '</span>' +
          '</div>' +
          (isBest ? '<div class="route-best-tag">★ Recommended</div>' : '');
        container.appendChild(card);
      });
    }
  };
})();
