window.TI = window.TI || {};

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const els = {
    viewToggles: document.querySelectorAll('.view-toggle-btn'),
    dashboard: document.getElementById('app'),
    currentTime: document.getElementById('current-time'),
    avgSpeed: document.getElementById('statAvgSpeedVal'),
    activeIncidents: document.getElementById('statIncidentsVal'),
    congestionIndex: document.getElementById('statCongestionVal'),
    alertsToday: document.getElementById('statAlertsVal'),
    footerAvgSpeed: document.getElementById('footerSpeed'),
    footerIncidents: document.getElementById('footerIncidents'),
    footerCongestion: document.getElementById('footerCongestion'),
    footerZones: document.getElementById('footerZones'),
    footerTime: document.getElementById('footerTime'),
    routeList: document.getElementById('routeList'),
    incidentFeed: document.getElementById('alertFeed'),
    incidentTable: document.getElementById('incidentTableBody'),
    incidentFilters: document.querySelectorAll('#incidentFilters .btn'),
    volumeChartCtx: document.getElementById('chartVolume') ? document.getElementById('chartVolume').getContext('2d') : null,
    incidentChartCtx: document.getElementById('chartIncidents') ? document.getElementById('chartIncidents').getContext('2d') : null,
    btnRecalculate: document.getElementById('btnRecalculate'),
    alertCount: document.getElementById('alertCount')
  };

  let currentIncidentFilter = 'all';

  // View Switching
  els.viewToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      els.viewToggles.forEach(b => b.classList.remove('active'));
      const target = e.target;
      target.classList.add('active');
      
      const view = target.getAttribute('data-view');
      if (view === 'authority') {
        els.dashboard.classList.remove('view-commuter');
        els.dashboard.classList.add('view-authority');
      } else {
        els.dashboard.classList.remove('view-authority');
        els.dashboard.classList.add('view-commuter');
      }
      
      setTimeout(() => {
        TI.Map.invalidateSize();
      }, 350);
    });
  });

  // Incident Filtering
  if (els.incidentFilters) {
    els.incidentFilters.forEach(btn => {
      btn.addEventListener('click', (e) => {
        els.incidentFilters.forEach(b => b.classList.remove('active'));
        const target = e.target;
        target.classList.add('active');
        currentIncidentFilter = target.getAttribute('data-filter');
        TI.Incidents.renderTable(els.incidentTable, TI.Data.getIncidents(), currentIncidentFilter);
      });
    });
  }

  // Recalculate button
  if (els.btnRecalculate) {
    els.btnRecalculate.addEventListener('click', () => {
      TI.Data.recalculateRoutes();
    });
  }

  // Initialize Map
  const map = TI.Map.init('map');
  TI.Congestion.init(map);
  TI.Incidents.init(map);
  TI.Routes.init(map);
  TI.Alerts.init();
  TI.Zones.init(map);

  // Initial Charts
  if (els.volumeChartCtx) TI.Charts.initVolumeChart(els.volumeChartCtx, TI.Data.getTrafficVolume24h());
  if (els.incidentChartCtx) TI.Charts.initIncidentChart(els.incidentChartCtx, TI.Data.getIncidentBreakdown());

  // Data Updates
  TI.Data.on('update', (data) => {
    // Update map layers
    TI.Congestion.update(data.hotspots);
    TI.Incidents.update(data.incidents);
    TI.Routes.update(data.routes);

    // Update UI components
    TI.Routes.renderList(els.routeList, data.routes);
    TI.Incidents.renderFeed(els.incidentFeed, data.incidents);
    TI.Incidents.renderTable(els.incidentTable, data.incidents, currentIncidentFilter);

    // Update Stats
    if (els.avgSpeed) els.avgSpeed.textContent = data.stats.avgSpeed;
    if (els.activeIncidents) els.activeIncidents.textContent = data.stats.activeIncidents;
    if (els.congestionIndex) els.congestionIndex.textContent = data.stats.congestionIndex;
    if (els.alertsToday) els.alertsToday.textContent = data.stats.alertsToday;
    
    // Update Footer Stats
    if (els.footerAvgSpeed) els.footerAvgSpeed.textContent = data.stats.avgSpeed;
    if (els.footerIncidents) els.footerIncidents.textContent = data.stats.activeIncidents;
    if (els.footerCongestion) els.footerCongestion.textContent = data.stats.congestionIndex;
    if (els.footerZones) els.footerZones.textContent = data.stats.monitoredZones;
    if (els.footerTime) els.footerTime.textContent = TI.Utils.formatTime(new Date());

    // Update Charts sporadically
    if (Math.random() < 0.2) {
      TI.Charts.updateVolumeChart(TI.Data.getTrafficVolume24h());
    }
  });

  TI.Data.on('incident', (incident) => {
    if (els.incidentChartCtx) TI.Charts.updateIncidentChart(TI.Data.getIncidentBreakdown());
  });

  TI.Data.on('alert', (alert) => {
    TI.Alerts.showBanner(alert);
    if (els.alertCount) els.alertCount.textContent = TI.Data.getAlerts().length;
  });

  // Start Simulation
  TI.Data.init();
});
