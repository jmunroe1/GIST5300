const mapEl = document.getElementById('map');
if (mapEl) {
  const defaultCenter = [43.07, -107.29];
  const map = L.map('map').setView(defaultCenter, 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]);
  }

  fetch('data/landmarks.geojson').then(r => r.json()).then(geo => {
    try{
      if (geo.features && geo.features.length){
        const f0 = geo.features[0];
        if (f0.geometry && f0.geometry.coordinates){
          const [lon, lat] = f0.geometry.coordinates;
          if (!Number.isNaN(lat) && !Number.isNaN(lon)) map.setView([lat, lon], 12);
        }
      }

      L.geoJSON(geo, {
        pointToLayer: (feature, latlng) => L.marker(latlng),
        onEachFeature: (feature, layer) => {
          const props = feature.properties || {};
          const name = props.name || props.title || 'Landmark';
          const desc = props.description || props.desc || '';
          layer.bindPopup(`<strong>${escapeHtml(name)}</strong><div>${escapeHtml(desc)}</div>`);
        }
      }).addTo(map);
    }catch(err){
      console.error('Error processing GeoJSON', err);
    }
  }).catch(err => {
    console.warn('Could not load geojson', err);
  });
}
