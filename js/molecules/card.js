import { truncate, formatUrl, regionBadges } from '../atoms/utils.js';

export function createCard(org) {
  const web = formatUrl(org.web);
  return `
    <article class="org-card" data-id="${org._id}">
      <div class="org-card__body">
        <h3 class="org-card__name">${org.nombre}</h3>
        <p class="org-card__desc">${truncate(org.descripcion, 150)}</p>
        ${org.beneficiarios ? `<p class="org-card__bene"><strong>Para:</strong> ${truncate(org.beneficiarios, 80)}</p>` : ''}
      </div>
      <div class="org-card__meta">
        <div class="org-card__regions">${regionBadges(org.regiones)}</div>
        <div class="org-card__actions">
          ${web ? `<a href="${web}" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Sitio web</a>` : ''}
          <button class="btn btn--primary btn--sm" onclick="openOrgModal('${org._id}')">Ver más</button>
        </div>
      </div>
    </article>`;
}
