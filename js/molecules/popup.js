import { truncate } from '../atoms/utils.js';

export function createPopup(org) {
  return `
    <div class="popup">
      <p class="popup__region">📍 ${org.regiones || ''}</p>
      <h3 class="popup__name">${org.nombre}</h3>
      <p class="popup__desc">${truncate(org.descripcion, 100)}</p>
      <button class="btn btn--primary btn--sm" onclick="openOrgModal('${org._id}')">Ver más →</button>
    </div>`;
}
