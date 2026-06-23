import { CHILE_REGIONS, CHILE_COMMUNES, normalizeGeo } from '../data/chile.js';
import { splitList } from '../atoms/utils.js';
import { createPopup } from '../molecules/popup.js';

let map = null;
let clusterGroup = null;

export function initMap() {
  map = L.map('map', { zoomControl: true }).setView([-38, -71], 5);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://openstreetmap.org" target="_blank">OpenStreetMap</a>',
    maxZoom: 18,
  }).addTo(map);

  clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    iconCreateFunction: cluster => L.divIcon({
      html: `<div class="cluster-icon">${cluster.getChildCount()}</div>`,
      className: 'cluster-wrapper',
      iconSize: [40, 40],
    }),
  });

  map.addLayer(clusterGroup);
}

export function renderMarkers(orgs) {
  clusterGroup.clearLayers();

  orgs.forEach(org => {
    const coords = resolveCoords(org);
    coords.forEach(coord => {
      const marker = L.circleMarker([coord.lat, coord.lng], {
        radius: 9,
        fillColor: '#D4622A',
        color: '#fff',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.92,
      });
      marker.bindPopup(createPopup(org), { maxWidth: 280, className: 'custom-popup' });
      clusterGroup.addLayer(marker);
    });
  });
}

// An organization can appear in multiple locations
function resolveCoords(org) {
  const coords = [];

  // Try communes first (more precise)
  splitList(org.comunas).forEach(c => {
    const key = normalizeGeo(c);
    if (CHILE_COMMUNES[key]) coords.push(CHILE_COMMUNES[key]);
  });

  // Fall back to regions
  if (coords.length === 0) {
    splitList(org.regiones).forEach(r => {
      const coord = CHILE_REGIONS[r.trim()];
      if (coord) coords.push(coord);
    });
  }

  // Default: center of Chile
  if (coords.length === 0) coords.push({ lat: -33.45, lng: -70.67 });

  return coords;
}
