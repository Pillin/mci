import { fetchOrgs } from './services/api.js';
import { initMap, renderMarkers } from './organisms/map.js';
import { initSearch } from './organisms/search.js';
import { renderCards } from './organisms/cards.js';
import { createModalContent } from './molecules/modal.js';
import { splitList } from './atoms/utils.js';

let allOrgs = [];
const modal = () => document.getElementById('org-modal');

async function init() {
  initMap();
  setupModal();
  setupViewToggle();

  const statsEl = document.getElementById('result-count');
  statsEl.textContent = 'Cargando…';

  try {
    allOrgs = await fetchOrgs();
    updateStats(allOrgs);
    renderMarkers(allOrgs);
    renderCards(allOrgs);
    initSearch(allOrgs, onFilter);
  } catch (err) {
    console.error(err);
    statsEl.textContent = 'Error al cargar los datos.';
    document.getElementById('cards-container').innerHTML =
      `<div class="empty-state"><p>No se pudieron cargar los datos. Verifica la URL en <code>js/services/api.js</code>.</p></div>`;
  }
}

function onFilter(filtered) {
  renderMarkers(filtered);
  renderCards(filtered);
}

function updateStats(orgs) {
  const regions = new Set(
    orgs.flatMap(o => splitList(o.regiones).map(r => r.trim()))
  );
  const el = document.getElementById('result-count');
  el.textContent = `${orgs.length} organización${orgs.length !== 1 ? 'es' : ''} en ${regions.size} región${regions.size !== 1 ? 'es' : ''}`;
}

// Modal -----------------------------------------------------------------------

function setupModal() {
  document.getElementById('modal-overlay').addEventListener('click', closeModal);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

window.openOrgModal = function (id) {
  const org = allOrgs.find(o => o._id === id);
  if (!org) return;
  document.getElementById('modal-body').innerHTML = createModalContent(org);
  modal().style.display = 'flex';
  document.body.style.overflow = 'hidden';
};

function closeModal() {
  modal().style.display = 'none';
  document.body.style.overflow = '';
}

// View toggle -----------------------------------------------------------------

function setupViewToggle() {
  const mapContainer = document.getElementById('map-container');
  const cardsContainer = document.getElementById('cards-container');
  const btnMap = document.getElementById('btn-map-view');
  const btnList = document.getElementById('btn-list-view');

  btnMap.addEventListener('click', () => {
    mapContainer.hidden = false;
    cardsContainer.hidden = true;
    btnMap.classList.add('toggle-btn--active');
    btnList.classList.remove('toggle-btn--active');
  });

  btnList.addEventListener('click', () => {
    mapContainer.hidden = true;
    cardsContainer.hidden = false;
    btnList.classList.add('toggle-btn--active');
    btnMap.classList.remove('toggle-btn--active');
  });
}

document.addEventListener('DOMContentLoaded', init);
