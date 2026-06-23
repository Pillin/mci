import { formatUrl, regionBadges, splitList } from '../atoms/utils.js';

export function createModalContent(org) {
  const web = formatUrl(org.web);

  const sections = [
    org.descripcion && section('¿Qué hacen?', org.descripcion),
    org.beneficiarios && section('Beneficiarios/as directos', org.beneficiarios),
    org.comunas && section('📍 Comunas', org.comunas),
    org.contacto && section('Contacto público', linkifyContact(org.contacto)),
    org.redes && section('Redes sociales', linkifyContact(org.redes)),
  ].filter(Boolean).join('');

  return `
    <div class="modal-card">
      <div class="modal-card__header">
        <h2 class="modal-card__name">${org.nombre}</h2>
        <div class="modal-card__regions">${regionBadges(org.regiones)}</div>
      </div>
      <div class="modal-card__body">
        ${sections}
      </div>
      ${web ? `
      <div class="modal-card__footer">
        <a href="${web}" target="_blank" rel="noopener" class="btn btn--primary">🌐 Visitar sitio web</a>
      </div>` : ''}
    </div>`;
}

function section(title, content) {
  return `<section class="modal-section"><h4>${title}</h4><p>${content}</p></section>`;
}

function linkifyContact(str) {
  if (!str) return '';
  // Wrap URLs in anchor tags
  return str.replace(/(https?:\/\/[^\s]+)/g, url => `<a href="${url}" target="_blank" rel="noopener">${url}</a>`);
}
