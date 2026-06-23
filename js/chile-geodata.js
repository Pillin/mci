// Centroides aproximados por región (usados si no se encuentra la comuna)
const CHILE_REGIONS = {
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
  'Nacional':            { lat: -33.4513, lng: -70.6653 },
};

// Coordenadas de comunas principales (normalizado sin tildes, minúsculas)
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
  // Valparaíso
  'valparaiso':      { lat: -33.0472, lng: -71.6127 },
  'vina del mar':    { lat: -33.0245, lng: -71.5518 },
  'quilpue':         { lat: -33.0485, lng: -71.4417 },
  'san antonio':     { lat: -33.5937, lng: -71.6032 },
  'quillota':        { lat: -32.8780, lng: -71.2492 },
  'los andes':       { lat: -32.8347, lng: -70.5968 },
  // Coquimbo
  'la serena':       { lat: -29.9027, lng: -71.2519 },
  'coquimbo':        { lat: -29.9602, lng: -71.3390 },
  'ovalle':          { lat: -30.5986, lng: -71.2005 },
  // Atacama
  'copiapo':         { lat: -27.3666, lng: -70.3323 },
  'caldera':         { lat: -27.0676, lng: -70.8189 },
  // Antofagasta
  'antofagasta':     { lat: -23.6500, lng: -70.3954 },
  'calama':          { lat: -22.4567, lng: -68.9239 },
  // Tarapacá
  'iquique':         { lat: -20.2208, lng: -70.1431 },
  'alto hospicio':   { lat: -20.2699, lng: -70.1059 },
  // Arica y Parinacota
  'arica':           { lat: -18.4783, lng: -70.3126 },
  // O'Higgins
  'rancagua':        { lat: -34.1703, lng: -70.7397 },
  'san fernando':    { lat: -34.5848, lng: -70.9848 },
  // Maule
  'talca':           { lat: -35.4232, lng: -71.6556 },
  'curico':          { lat: -34.9792, lng: -71.2390 },
  'linares':         { lat: -35.8463, lng: -71.5956 },
  'constitucion':    { lat: -35.3327, lng: -72.4125 },
  // Ñuble
  'chillan':         { lat: -36.6066, lng: -72.1034 },
  // Biobío
  'concepcion':      { lat: -36.8201, lng: -73.0444 },
  'talcahuano':      { lat: -36.7231, lng: -73.1166 },
  'los angeles':     { lat: -37.4692, lng: -72.3539 },
  'coronel':         { lat: -37.0144, lng: -73.1499 },
  'lebu':            { lat: -37.6080, lng: -73.6514 },
  // La Araucanía
  'temuco':          { lat: -38.7359, lng: -72.5904 },
  'padre las casas': { lat: -38.7704, lng: -72.5779 },
  'nueva imperial':  { lat: -38.7444, lng: -72.9537 },
  'angol':           { lat: -37.7984, lng: -72.7082 },
  // Los Ríos
  'valdivia':        { lat: -39.8196, lng: -73.2451 },
  'la union':        { lat: -40.2936, lng: -73.0829 },
  // Los Lagos
  'puerto montt':    { lat: -41.4693, lng: -72.9424 },
  'osorno':          { lat: -40.5739, lng: -73.1352 },
  'castro':          { lat: -42.4797, lng: -73.7622 },
  'puerto varas':    { lat: -41.3165, lng: -72.9806 },
  // Aysén
  'coyhaique':       { lat: -45.5752, lng: -72.0662 },
  'puerto aysen':    { lat: -45.4015, lng: -72.6988 },
  // Magallanes
  'punta arenas':    { lat: -53.1638, lng: -70.9171 },
  'puerto natales':  { lat: -51.7300, lng: -72.5050 },
};

function normalizeGeo(str) {
  if (!str) return '';
  return str.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();
}

const CHILE_COMMUNES = {};
Object.entries(COMMUNES_RAW).forEach(([k, v]) => {
  CHILE_COMMUNES[k] = v;
});
