# Instrucciones de configuración
## Mapa Nacional de Organizaciones de Cuidados, Crianza e Infancia

---

## Paso 1 — Crear el Google Form

1. Ve a [forms.google.com](https://forms.google.com) y crea un nuevo formulario.
2. Ponle de título: **"Registro de organizaciones — Mapa Nacional de Crianza e Infancia"**
3. Agrega las siguientes preguntas en este orden exacto:

| N° | Pregunta | Tipo | Obligatoria |
|----|----------|------|-------------|
| 1 | Nombre de tu organización | Respuesta corta | Sí |
| 2 | Describe brevemente qué hace tu organización | Párrafo | Sí |
| 3 | ¿Quiénes son sus beneficiarios/as directos? | Párrafo | Sí |
| 4 | Nombre de quien está a cargo | Respuesta corta | Sí |
| 5 | Correo electrónico o teléfono del/la encargado/a *(no se muestra públicamente)* | Respuesta corta | Sí |
| 6 | Región(es) donde funciona | **Casillas de verificación** | Sí |
| 7 | Comunas donde funciona *(separa con coma si son varias, ej: Santiago, Providencia)* | Respuesta corta | No |
| 8 | Página web | Respuesta corta | No |
| 9 | Redes sociales *(Instagram, Facebook, etc.)* | Respuesta corta | No |
| 10 | ¿Cómo pueden contactarlos las personas interesadas? | Respuesta corta | Sí |

**Para la pregunta 6 (Regiones)**, las opciones deben ser exactamente estas:
```
Arica y Parinacota
Tarapacá
Antofagasta
Atacama
Coquimbo
Valparaíso
Metropolitana
O'Higgins
Maule
Ñuble
Biobío
La Araucanía
Los Ríos
Los Lagos
Aysén
Magallanes
Nacional
```

---

## Paso 2 — Conectar el Form con Google Sheets

1. En el formulario, haz clic en la pestaña **Respuestas**.
2. Haz clic en el ícono verde de Sheets (📊).
3. Elige **"Crear una nueva hoja de cálculo"** y dale un nombre (ej: `Base organizaciones`).
4. Haz clic en **Crear**.

Ahora cada vez que alguien complete el formulario, la respuesta aparece automáticamente en esa hoja.

---

## Paso 3 — Agregar la columna "Mostrar"

1. Abre la hoja de cálculo.
2. Ve a la última columna de datos (columna L).
3. En la celda L1, escribe: `Mostrar`
4. Para activar el checkbox en cada fila: selecciona las celdas de la columna L, ve a **Insertar > Casilla de verificación**.

Cuando quieras que una organización aparezca en el mapa, simplemente marca su casilla ✅.

---

## Paso 4 — Conectar el sitio con Google Sheets (Apps Script)

El sitio se conecta directamente a tu hoja mediante un pequeño script. Solo hay que hacerlo una vez.

### 4a — Abrir Apps Script
1. En tu hoja de cálculo, ve a **Extensiones > Apps Script**.
2. Borra todo el código que aparece.
3. Pega el siguiente código:

```javascript
const SHEET_NAME = 'Respuestas de formulario 1'; // Ajusta si tu hoja tiene otro nombre

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();

  const orgs = rows.slice(1) // omite la fila de encabezados
    .filter(row => row[11] === true) // solo las que tienen "Mostrar" marcado
    .map((row, i) => ({
      _id: String(i),
      nombre:        String(row[1] || ''),
      descripcion:   String(row[2] || ''),
      beneficiarios: String(row[3] || ''),
      // row[4] y row[5] son privados, no se envían al sitio
      regiones:      String(row[6] || ''),
      comunas:       String(row[7] || ''),
      web:           String(row[8] || ''),
      redes:         String(row[9] || ''),
      contacto:      String(row[10] || ''),
    }));

  const output = ContentService.createTextOutput(JSON.stringify({ orgs }));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
```

4. Haz clic en **Guardar** (ícono de disquete o Ctrl+S).

### 4b — Publicar como aplicación web
1. Haz clic en **Implementar > Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Descripción: `API pública mapa organizaciones`.
4. Ejecutar como: **Yo**.
5. Quién tiene acceso: **Cualquier persona**.
6. Haz clic en **Implementar**.
7. Copia la **URL de la aplicación web** (se ve así: `https://script.google.com/macros/s/AKfycb.../exec`).

### 4c — Pegar la URL en el sitio
1. Abre el archivo `js/services/api.js` en un editor de texto.
2. Reemplaza `REEMPLAZA_CON_TU_URL_DE_APPS_SCRIPT` con la URL que copiaste:

```javascript
const API_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
```

3. Guarda el archivo.

---

## Paso 5 — Publicar en GitHub Pages

### Si nunca has usado GitHub:
1. Crea una cuenta en [github.com](https://github.com).
2. Descarga [GitHub Desktop](https://desktop.github.com) (la forma más fácil).
3. En GitHub Desktop, ve a **File > New Repository**.
4. Nombre: `mapa-organizaciones` (o el que prefieras).
5. Arrastra todos los archivos de este proyecto a esa carpeta.
6. Haz clic en **Commit to main** y luego **Publish repository**.

### Activar GitHub Pages:
1. Ve a tu repositorio en github.com.
2. Haz clic en **Settings** (⚙️).
3. En el menú lateral, haz clic en **Pages**.
4. En "Branch", selecciona `main` y la carpeta `/root`.
5. Haz clic en **Save**.
6. En unos minutos, tu sitio estará disponible en: `https://TU-USUARIO.github.io/mapa-organizaciones/`

### Para actualizar el sitio después:
- En GitHub Desktop, guarda los cambios → **Commit** → **Push origin**.
- Los cambios en el Google Sheet (marcar/desmarcar casillas) se ven **automáticamente** sin necesidad de actualizar GitHub.

---

## Agregar el link del formulario en el botón de la página

Abre `index.html` y busca la línea:
```html
<a href="FORM_URL" ...>
```
Reemplaza `FORM_URL` con la URL de tu Google Form (el link para compartir, que termina en `/viewform`).

---

## Solución de problemas

**El mapa no muestra organizaciones:**
- Verifica que la URL en `js/services/api.js` es correcta.
- Verifica que el Apps Script está publicado como "Cualquier persona".
- Abre la URL del Apps Script directamente en el navegador — debería mostrar un JSON.

**Las organizaciones no aparecen en su región correcta:**
- Verifica que las regiones en el Google Form usen exactamente los mismos nombres que aparecen en el Paso 1.
- Si una organización tiene múltiples regiones, asegúrate de que están separadas por comas.

**Una organización marcada no aparece:**
- Después de marcar la casilla, el cambio es inmediato. Recarga la página del sitio.
- Si usaste "Reimplementar" en Apps Script, usa la nueva URL.

---

## Columnas del Google Sheet (referencia)

| Columna | Contenido | Pública |
|---------|-----------|---------|
| A | Marca temporal | — |
| B | Nombre | ✅ |
| C | Descripción | ✅ |
| D | Beneficiarios | ✅ |
| E | Nombre encargado/a | ❌ |
| F | Contacto encargado/a | ❌ |
| G | Regiones | ✅ |
| H | Comunas | ✅ |
| I | Página web | ✅ |
| J | Redes sociales | ✅ |
| K | Contacto público | ✅ |
| L | Mostrar (checkbox) | — |
