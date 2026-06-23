import { normalizeText, splitList } from '../atoms/utils.js';

export function initSearch(allOrgs, onChange) {
  const input = document.getElementById('search-input');
  const select = document.getElementById('region-filter');
  const clearBtn = document.getElementById('clear-btn');

  populateRegions(allOrgs, select);

  function filter() {
    const query = normalizeText(input.value);
    const region = select.value;

    const filtered = allOrgs.filter(org => {
      const matchQuery = !query
        || normalizeText(org.nombre).includes(query)
        || normalizeText(org.descripcion).includes(query)
        || normalizeText(org.beneficiarios).includes(query);

      const matchRegion = !region
        || splitList(org.regiones).some(r => r.trim() === region);

      return matchQuery && matchRegion;
    });

    onChange(filtered);
    updateCount(filtered.length, allOrgs.length);
  }

  input.addEventListener('input', filter);
  select.addEventListener('change', filter);
  clearBtn.addEventListener('click', () => {
    input.value = '';
    select.value = '';
    filter();
  });
}

function populateRegions(orgs, select) {
  const regions = new Set();
  orgs.forEach(org => splitList(org.regiones).forEach(r => regions.add(r.trim())));
  Array.from(regions).sort().forEach(r => {
    const opt = document.createElement('option');
    opt.value = r;
    opt.textContent = r;
    select.appendChild(opt);
  });
}

function updateCount(shown, total) {
  const el = document.getElementById('result-count');
  if (el) el.textContent = shown === total
    ? `${total} organización${total !== 1 ? 'es' : ''}`
    : `${shown} de ${total} organización${total !== 1 ? 'es' : ''}`;
}
