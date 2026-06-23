import { normalizeGeo, COMMUNE_TO_REGION } from '../data/chile.js';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT5zUdDUDjnqmaKLc0zltlKpEJ6QYtr8q6SeIcMb9eCuQwt6CzJ242SJJMunII6BEvotfhdtKcNIc7K/pub?gid=586023016&single=true&output=csv';
const CORS_PROXY = 'https://corsproxy.io/?';

// Columnas reales del formulario
// 0: Marca temporal
// 1: Nombre de tu organización
// 2: Describe brevemente qué hace tu organización
// 3: ¿Quiénes son sus beneficiarios/as directos?
// 4: Nombre de quien está a cargo         ← privado
// 5: Correo/teléfono del/la encargado/a   ← privado
// 6: Comunas donde funciona
// 7: Página web
// 8: Redes sociales
// 9: ¿Cómo pueden contactarlos?
// 10: Mostrar

export async function fetchOrgs() {
  const url = CORS_PROXY + encodeURIComponent(SHEET_URL);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Error ${res.status} al cargar el Sheet`);
  const text = await res.text();

  const result = Papa.parse(text, { skipEmptyLines: true });
  return result.data
    .slice(1) // omitir encabezados
    .filter(row => row[10] && row[10].trim().toUpperCase() === 'TRUE')
    .map((row, i) => {
      const comunas = row[6] || '';
      return {
        _id:           String(i),
        nombre:        row[1]  || '',
        descripcion:   row[2]  || '',
        beneficiarios: row[3]  || '',
        // row[4] y row[5] son privados
        regiones:      derivarRegiones(comunas),
        comunas,
        web:           row[7]  || '',
        redes:         row[8]  || '',
        contacto:      row[9]  || '',
      };
    });
}

function derivarRegiones(comunasStr) {
  const comunas = comunasStr.split(/[,;]/).map(c => c.trim()).filter(Boolean);
  const regiones = new Set();
  comunas.forEach(c => {
    const region = COMMUNE_TO_REGION[normalizeGeo(c)];
    if (region) regiones.add(region);
  });
  return Array.from(regiones).join(', ');
}
