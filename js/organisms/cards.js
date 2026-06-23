import { createCard } from '../molecules/card.js';

export function renderCards(orgs) {
  const container = document.getElementById('cards-container');
  if (!orgs.length) {
    container.innerHTML = `
      <div class="cards-grid">
        <div class="empty-state">
          <p>No se encontraron organizaciones con esos criterios.</p>
          <p>Intenta con otro término o región.</p>
        </div>
      </div>`;
    return;
  }
  container.innerHTML = `<div class="cards-grid">${orgs.map(org => createCard(org)).join('')}</div>`;
}
