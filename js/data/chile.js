// Centroides por región
export const CHILE_REGIONS = {
  'Arica y Parinacota':  { lat: -18.4746, lng: -70.2979 },
  'Tarapacá':            { lat: -20.2307, lng: -69.3178 },
  'Antofagasta':         { lat: -23.6509, lng: -70.3975 },
  'Atacama':             { lat: -27.3668, lng: -70.3323 },
  'Coquimbo':            { lat: -30.2653, lng: -71.2229 },
  'Valparaíso':          { lat: -33.0458, lng: -71.6197 },
  'Metropolitana':       { lat: -33.4513, lng: -70.6653 },
  "O'Higgins":           { lat: -34.5755, lng: -71.0022 },
  'Maule':               { lat: -35.4264, lng: -71.6554 },
  'Ñuble':               { lat: -36.7226, lng: -71.7614 },
  'Biobío':              { lat: -37.4622, lng: -73.1558 },
  'La Araucanía':        { lat: -38.9489, lng: -72.3311 },
  'Los Ríos':            { lat: -39.8142, lng: -73.2459 },
  'Los Lagos':           { lat: -41.8695, lng: -72.9413 },
  'Aysén':               { lat: -45.5752, lng: -72.0662 },
  'Magallanes':          { lat: -51.7199, lng: -72.5250 },
  'Nacional':            { lat: -38.0, lng: -71.0 },
};

const COMMUNES_RAW = {
  // Metropolitana
  'santiago':        { lat: -33.4569, lng: -70.6483 },
  'providencia':     { lat: -33.4328, lng: -70.6188 },
  'las condes':      { lat: -33.4112, lng: -70.5721 },
  'maipu':           { lat: -33.5095, lng: -70.7660 },
  'la florida':      { lat: -33.5238, lng: -70.5928 },
  'puente alto':     { lat: -33.6117, lng: -70.5751 },
  'quilicura':       { lat: -33.3595, lng: -70.7379 },
  'la pintana':      { lat: -33.5799, lng: -70.6425 },
  'san bernardo':    { lat: -33.5917, lng: -70.6986 },
  'nunoa':           { lat: -33.4571, lng: -70.5961 },
  'penalolen':       { lat: -33.4888, lng: -70.5389 },
  'lo barnechea':    { lat: -33.3479, lng: -70.5154 },
  'vitacura':        { lat: -33.3916, lng: -70.5772 },
  'recoleta':        { lat: -33.4036, lng: -70.6310 },
  'colina':          { lat: -33.2033, lng: -70.6779 },
  'lampa':           { lat: -33.2889, lng: -70.8762 },
  'melipilla':       { lat: -33.6940, lng: -71.2109 },
  'talagante':       { lat: -33.6676, lng: -70.9303 },
  'penaflor':        { lat: -33.6023, lng: -70.8920 },
  'macul':           { lat: -33.4883, lng: -70.6012 },
  'san miguel':      { lat: -33.4992, lng: -70.6499 },
  'estacion central':{ lat: -33.4569, lng: -70.6833 },
  'cerrillos':       { lat: -33.4971, lng: -70.7244 },
  'pedro aguirre cerda': { lat: -33.4951, lng: -70.6640 },
  'lo espejo':       { lat: -33.5145, lng: -70.6968 },
  'el bosque':       { lat: -33.5622, lng: -70.6693 },
  'lo prado':        { lat: -33.4463, lng: -70.7220 },
  'renca':           { lat: -33.4043, lng: -70.7237 },
  'conchali':        { lat: -33.3823, lng: -70.6536 },
  'independencia':   { lat: -33.4120, lng: -70.6500 },
  'quinta normal':   { lat: -33.4347, lng: -70.6899 },
  'cerro navia':     { lat: -33.4297, lng: -70.7354 },
  'pudahuel':        { lat: -33.4381, lng: -70.7768 },
  'huechuraba':      { lat: -33.3637, lng: -70.6459 },
  'la reina':        { lat: -33.4452, lng: -70.5417 },
  'san joaquin':     { lat: -33.4961, lng: -70.6202 },
  // Valparaíso
  'valparaiso':      { lat: -33.0472, lng: -71.6127 },
  'vina del mar':    { lat: -33.0245, lng: -71.5518 },
  'quilpue':         { lat: -33.0485, lng: -71.4417 },
  'san antonio':     { lat: -33.5937, lng: -71.6032 },
  'quillota':        { lat: -32.8780, lng: -71.2492 },
  'los andes':       { lat: -32.8347, lng: -70.5968 },
  'san felipe':      { lat: -32.7497, lng: -70.7241 },
  'villa alemana':   { lat: -33.0392, lng: -71.3759 },
  'limache':         { lat: -32.9966, lng: -71.2649 },
  'la calera':       { lat: -32.7897, lng: -71.2000 },
  // Coquimbo
  'la serena':       { lat: -29.9027, lng: -71.2519 },
  'coquimbo':        { lat: -29.9602, lng: -71.3390 },
  'ovalle':          { lat: -30.5986, lng: -71.2005 },
  'illapel':         { lat: -31.6340, lng: -71.1643 },
  // Atacama
  'copiapo':         { lat: -27.3666, lng: -70.3323 },
  'caldera':         { lat: -27.0676, lng: -70.8189 },
  'vallenar':        { lat: -28.5705, lng: -70.7594 },
  // Antofagasta
  'antofagasta':     { lat: -23.6500, lng: -70.3954 },
  'calama':          { lat: -22.4567, lng: -68.9239 },
  'tocopilla':       { lat: -22.0921, lng: -70.1985 },
  // Tarapacá
  'iquique':         { lat: -20.2208, lng: -70.1431 },
  'alto hospicio':   { lat: -20.2699, lng: -70.1059 },
  // Arica y Parinacota
  'arica':           { lat: -18.4783, lng: -70.3126 },
  "putre":           { lat: -18.1956, lng: -69.5618 },
  // O'Higgins
  'rancagua':        { lat: -34.1703, lng: -70.7397 },
  'san fernando':    { lat: -34.5848, lng: -70.9848 },
  'santa cruz':      { lat: -34.6386, lng: -71.3615 },
  // Maule
  'talca':           { lat: -35.4232, lng: -71.6556 },
  'curico':          { lat: -34.9792, lng: -71.2390 },
  'linares':         { lat: -35.8463, lng: -71.5956 },
  'cauquenes':       { lat: -35.9676, lng: -72.3203 },
  'constitucion':    { lat: -35.3327, lng: -72.4125 },
  // Ñuble
  'chillan':         { lat: -36.6066, lng: -72.1034 },
  'chillan viejo':   { lat: -36.6222, lng: -72.1080 },
  'san carlos':      { lat: -36.4247, lng: -71.9550 },
  // Biobío
  'concepcion':      { lat: -36.8201, lng: -73.0444 },
  'talcahuano':      { lat: -36.7231, lng: -73.1166 },
  'los angeles':     { lat: -37.4692, lng: -72.3539 },
  'coronel':         { lat: -37.0144, lng: -73.1499 },
  'san pedro de la paz': { lat: -36.8642, lng: -73.1096 },
  'hualpen':         { lat: -36.8024, lng: -73.1523 },
  'chiguayante':     { lat: -36.9213, lng: -73.0218 },
  // La Araucanía
  'temuco':          { lat: -38.7359, lng: -72.5904 },
  'padre las casas': { lat: -38.7704, lng: -72.5779 },
  'nueva imperial':  { lat: -38.7444, lng: -72.9537 },
  'angol':           { lat: -37.7984, lng: -72.7082 },
  'villarrica':      { lat: -39.2812, lng: -72.2226 },
  'pucón':           { lat: -39.2710, lng: -71.9771 },
  'pucon':           { lat: -39.2710, lng: -71.9771 },
  // Los Ríos
  'valdivia':        { lat: -39.8196, lng: -73.2451 },
  'la union':        { lat: -40.2936, lng: -73.0829 },
  'rio bueno':       { lat: -40.3290, lng: -72.9728 },
  // Los Lagos
  'puerto montt':    { lat: -41.4693, lng: -72.9424 },
  'osorno':          { lat: -40.5739, lng: -73.1352 },
  'castro':          { lat: -42.4797, lng: -73.7622 },
  'puerto varas':    { lat: -41.3165, lng: -72.9806 },
  'ancud':           { lat: -41.8697, lng: -73.8258 },
  'quellón':         { lat: -43.1190, lng: -73.6148 },
  'quellon':         { lat: -43.1190, lng: -73.6148 },
  // Aysén
  'coyhaique':       { lat: -45.5752, lng: -72.0662 },
  'puerto aysen':    { lat: -45.4015, lng: -72.6988 },
  'cochrane':        { lat: -47.2465, lng: -72.5752 },
  // Magallanes
  'punta arenas':    { lat: -53.1638, lng: -70.9171 },
  'puerto natales':  { lat: -51.7300, lng: -72.5050 },
  'porvenir':        { lat: -53.2935, lng: -70.3666 },
};

// Mapeo de comunas → región (para derivar la región cuando no viene en el formulario)
export const COMMUNE_TO_REGION = {
  // Metropolitana
  'santiago': 'Metropolitana', 'providencia': 'Metropolitana', 'las condes': 'Metropolitana',
  'maipu': 'Metropolitana', 'la florida': 'Metropolitana', 'puente alto': 'Metropolitana',
  'quilicura': 'Metropolitana', 'la pintana': 'Metropolitana', 'san bernardo': 'Metropolitana',
  'nunoa': 'Metropolitana', 'penalolen': 'Metropolitana', 'lo barnechea': 'Metropolitana',
  'vitacura': 'Metropolitana', 'recoleta': 'Metropolitana', 'colina': 'Metropolitana',
  'lampa': 'Metropolitana', 'melipilla': 'Metropolitana', 'talagante': 'Metropolitana',
  'penaflor': 'Metropolitana', 'macul': 'Metropolitana', 'san miguel': 'Metropolitana',
  'estacion central': 'Metropolitana', 'cerrillos': 'Metropolitana',
  'pedro aguirre cerda': 'Metropolitana', 'lo espejo': 'Metropolitana',
  'el bosque': 'Metropolitana', 'lo prado': 'Metropolitana', 'renca': 'Metropolitana',
  'conchali': 'Metropolitana', 'independencia': 'Metropolitana',
  'quinta normal': 'Metropolitana', 'cerro navia': 'Metropolitana',
  'pudahuel': 'Metropolitana', 'huechuraba': 'Metropolitana', 'la reina': 'Metropolitana',
  'san joaquin': 'Metropolitana',
  // Valparaíso
  'valparaiso': 'Valparaíso', 'vina del mar': 'Valparaíso', 'quilpue': 'Valparaíso',
  'san antonio': 'Valparaíso', 'quillota': 'Valparaíso', 'los andes': 'Valparaíso',
  'san felipe': 'Valparaíso', 'villa alemana': 'Valparaíso', 'limache': 'Valparaíso',
  'la calera': 'Valparaíso',
  // Coquimbo
  'la serena': 'Coquimbo', 'coquimbo': 'Coquimbo', 'ovalle': 'Coquimbo', 'illapel': 'Coquimbo',
  // Atacama
  'copiapo': 'Atacama', 'caldera': 'Atacama', 'vallenar': 'Atacama',
  // Antofagasta
  'antofagasta': 'Antofagasta', 'calama': 'Antofagasta', 'tocopilla': 'Antofagasta',
  // Tarapacá
  'iquique': 'Tarapacá', 'alto hospicio': 'Tarapacá',
  // Arica y Parinacota
  'arica': 'Arica y Parinacota', 'putre': 'Arica y Parinacota',
  // O'Higgins
  'rancagua': "O'Higgins", 'san fernando': "O'Higgins", 'santa cruz': "O'Higgins",
  // Maule
  'talca': 'Maule', 'curico': 'Maule', 'linares': 'Maule',
  'cauquenes': 'Maule', 'constitucion': 'Maule',
  // Ñuble
  'chillan': 'Ñuble', 'chillan viejo': 'Ñuble', 'san carlos': 'Ñuble',
  // Biobío
  'concepcion': 'Biobío', 'talcahuano': 'Biobío', 'los angeles': 'Biobío',
  'coronel': 'Biobío', 'san pedro de la paz': 'Biobío', 'hualpen': 'Biobío',
  'chiguayante': 'Biobío', 'lebu': 'Biobío',
  // La Araucanía
  'temuco': 'La Araucanía', 'padre las casas': 'La Araucanía',
  'nueva imperial': 'La Araucanía', 'angol': 'La Araucanía',
  'villarrica': 'La Araucanía', 'pucon': 'La Araucanía',
  // Los Ríos
  'valdivia': 'Los Ríos', 'la union': 'Los Ríos', 'rio bueno': 'Los Ríos',
  // Los Lagos
  'puerto montt': 'Los Lagos', 'osorno': 'Los Lagos', 'castro': 'Los Lagos',
  'puerto varas': 'Los Lagos', 'ancud': 'Los Lagos', 'quellon': 'Los Lagos',
  // Aysén
  'coyhaique': 'Aysén', 'puerto aysen': 'Aysén', 'cochrane': 'Aysén',
  // Magallanes
  'punta arenas': 'Magallanes', 'puerto natales': 'Magallanes', 'porvenir': 'Magallanes',
};

export function normalizeGeo(str) {
  if (!str) return '';
  return str.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const CHILE_COMMUNES = {};
Object.entries(COMMUNES_RAW).forEach(([k, v]) => {
  CHILE_COMMUNES[k] = v;
});
