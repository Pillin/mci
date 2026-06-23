export function normalizeText(str) {
  if (!str) return '';
  return str.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .trim();
}

export function truncate(str, max = 120) {
  if (!str || str.length <= max) return str || '';
  return str.substring(0, max).trimEnd() + '…';
}

export function formatUrl(url) {
  if (!url || !url.trim()) return null;
  const u = url.trim();
  return u.startsWith('http') ? u : 'https://' + u;
}

export function splitList(str) {
  if (!str) return [];
  return str.split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

export function regionBadges(regionStr) {
  return splitList(regionStr)
    .map(r => `<span class="badge">${r}</span>`)
    .join('');
}
