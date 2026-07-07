window.TI = window.TI || {};

TI.Zones = (function() {
  let mapRef = null;
  let zoneGroup = null;
  let visible = true;

  // Real Bengaluru schools and colleges
  const SCHOOL_ZONES = [
    { name: 'Bishop Cotton Boys\' School', lat: 12.9630, lng: 77.5890, type: 'school' },
    { name: 'National Public School, Indiranagar', lat: 12.9780, lng: 77.6390, type: 'school' },
    { name: 'Delhi Public School, Whitefield', lat: 12.9690, lng: 77.7460, type: 'school' },
    { name: 'Kendriya Vidyalaya, Malleswaram', lat: 12.9970, lng: 77.5700, type: 'school' },
    { name: 'St. Joseph\'s Boys\' High School', lat: 12.9670, lng: 77.5990, type: 'school' },
    { name: 'Baldwin Boys\' High School', lat: 12.9740, lng: 77.6060, type: 'school' },
    { name: 'Vidyashilp Academy, Yelahanka', lat: 13.0720, lng: 77.5930, type: 'school' },
    { name: 'Inventure Academy, Whitefield', lat: 12.9370, lng: 77.7300, type: 'school' },
    { name: 'Presidency School, RT Nagar', lat: 13.0180, lng: 77.5920, type: 'school' },
    { name: 'Ryan International, Kundalahalli', lat: 12.9600, lng: 77.7150, type: 'school' },
    { name: 'Sri Kumaran Children\'s Home, Mallasandra', lat: 12.9090, lng: 77.5510, type: 'school' },
    { name: 'Greenwood High, Sarjapur', lat: 12.8780, lng: 77.6780, type: 'school' },
    { name: 'Deens Academy, Whitefield', lat: 12.9690, lng: 77.7350, type: 'school' },
    { name: 'Mallya Aditi International School', lat: 12.9900, lng: 77.6390, type: 'school' },
    { name: 'Vibgyor High, Marathahalli', lat: 12.9560, lng: 77.7020, type: 'school' }
  ];

  const COLLEGE_ZONES = [
    { name: 'Indian Institute of Science (IISc)', lat: 12.9916, lng: 77.5712, type: 'college' },
    { name: 'RV College of Engineering', lat: 12.9237, lng: 77.4987, type: 'college' },
    { name: 'PES University, BSK', lat: 12.9343, lng: 77.5357, type: 'college' },
    { name: 'BMS College of Engineering', lat: 12.9414, lng: 77.5656, type: 'college' },
    { name: 'Christ University, Hosur Road', lat: 12.9344, lng: 77.6064, type: 'college' },
    { name: 'Bangalore University, Jnana Bharathi', lat: 12.9380, lng: 77.5060, type: 'college' },
    { name: 'IIIT Bangalore, Electronic City', lat: 12.8440, lng: 77.6630, type: 'college' },
    { name: 'Jain University, Jayanagar', lat: 12.9260, lng: 77.5780, type: 'college' },
    { name: 'St. Joseph\'s College, Langford', lat: 12.9466, lng: 77.5996, type: 'college' },
    { name: 'Mount Carmel College, Vasanth Nagar', lat: 12.9850, lng: 77.5970, type: 'college' },
    { name: 'Reva University, Yelahanka', lat: 13.1150, lng: 77.5680, type: 'college' },
    { name: 'MS Ramaiah Institute of Technology', lat: 13.0290, lng: 77.5650, type: 'college' },
    { name: 'Dayananda Sagar College, Kumaraswamy Layout', lat: 12.9100, lng: 77.5660, type: 'college' },
    { name: 'NMIT, Yelahanka', lat: 13.0990, lng: 77.5670, type: 'college' },
    { name: 'CMR University, ITPL', lat: 12.9850, lng: 77.7260, type: 'college' }
  ];

  function createZoneIcon(type) {
    const color = type === 'school' ? '#ab47bc' : '#42a5f5';
    const emoji = type === 'school' ? '🏫' : '🎓';
    return L.divIcon({
      className: 'zone-marker',
      html: '<div class="zone-marker-inner" style="background:' + color + '; box-shadow: 0 0 12px ' + color + '80;">' + emoji + '</div>',
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
  }

  function addZones() {
    if (!zoneGroup) return;
    zoneGroup.clearLayers();

    SCHOOL_ZONES.forEach(z => {
      // Add radius circle
      L.circle([z.lat, z.lng], {
        radius: 300,
        color: '#ab47bc',
        fillColor: '#ab47bc',
        fillOpacity: 0.10,
        weight: 1.5,
        dashArray: '6 4',
        className: 'zone-circle school-zone-circle'
      }).addTo(zoneGroup);

      // Add marker
      L.marker([z.lat, z.lng], { icon: createZoneIcon('school') })
        .bindPopup(
          '<div class="popup-content">' +
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
          '<span style="font-size:18px">🏫</span>' +
          '<b style="color:#ab47bc">School Zone</b>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:600;">' + z.name + '</div>' +
          '<div style="font-size:11px;color:#94a3b8;margin-top:4px;">⚠️ Speed limit: 25 km/h during school hours</div>' +
          '</div>'
        )
        .addTo(zoneGroup);
    });

    COLLEGE_ZONES.forEach(z => {
      // Add radius circle
      L.circle([z.lat, z.lng], {
        radius: 400,
        color: '#42a5f5',
        fillColor: '#42a5f5',
        fillOpacity: 0.08,
        weight: 1.5,
        dashArray: '6 4',
        className: 'zone-circle college-zone-circle'
      }).addTo(zoneGroup);

      // Add marker
      L.marker([z.lat, z.lng], { icon: createZoneIcon('college') })
        .bindPopup(
          '<div class="popup-content">' +
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
          '<span style="font-size:18px">🎓</span>' +
          '<b style="color:#42a5f5">College Zone</b>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:600;">' + z.name + '</div>' +
          '<div style="font-size:11px;color:#94a3b8;margin-top:4px;">⚠️ High pedestrian activity area</div>' +
          '</div>'
        )
        .addTo(zoneGroup);
    });

    // Update counts
    const schoolCountEl = document.getElementById('schoolCount');
    const collegeCountEl = document.getElementById('collegeCount');
    if (schoolCountEl) schoolCountEl.textContent = SCHOOL_ZONES.length;
    if (collegeCountEl) collegeCountEl.textContent = COLLEGE_ZONES.length;
  }

  return {
    init: function(map) {
      mapRef = map;
      zoneGroup = L.layerGroup().addTo(mapRef);
      addZones();

      // Toggle handler
      const toggle = document.getElementById('toggleZones');
      if (toggle) {
        toggle.addEventListener('change', function() {
          visible = this.checked;
          if (visible) {
            mapRef.addLayer(zoneGroup);
          } else {
            mapRef.removeLayer(zoneGroup);
          }
        });
      }
    },
    show: function() {
      if (zoneGroup && mapRef) {
        mapRef.addLayer(zoneGroup);
        visible = true;
      }
    },
    hide: function() {
      if (zoneGroup && mapRef) {
        mapRef.removeLayer(zoneGroup);
        visible = false;
      }
    },
    isVisible: function() { return visible; }
  };
})();
