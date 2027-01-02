# Kiri

Un compañero de bolsillo para mirar mejor lo cotidiano: una hoja de calendario con una observación al día, caminatas cortas, una cámara y un archivo de las cosas que encuentras.

Es una web app: se abre en el navegador del celular y se instala en la pantalla de inicio.

## Ponerla en línea

Solo la primera vez: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**. En uno o dos minutos queda en `https://romerrorrr.github.io/kirii/`. Cada cambio en `main` se publica solo.

## Instalarla en el celular

- **iPhone:** abre la dirección en Safari, toca Compartir y luego *Añadir a pantalla de inicio*. Ábrela desde el ícono.
- **Android:** abre la dirección en Chrome, menú ⋮ y luego *Instalar app*.

Instálala antes de empezar a guardar cosas: en iPhone, lo que guardas en la pestaña del navegador no pasa a la app instalada.

## Dónde viven tus cosas

Fotos, sonidos, notas y caminatas se guardan solo en tu celular, en la base de datos de la app. No hay servidor ni cuenta, y este repositorio no las recibe. Si borras la app, se borran. En **Settings → Save a copy of everything** sacas un archivo con todo, y con **Bring a copy back** lo recuperas.

## Probarla en un computador

```
npx serve .
```

Cada pantalla se abre directo con su nombre: `#today`, `#dial` (Explore), `#tickets`, `#capture`, `#archive`, `#species`, `#pets`.

## Qué hay

| Archivo | Qué contiene |
| --- | --- |
| `src/template.html` | Las pantallas |
| `src/styles.css`, `src/shell.css` | Estilos, tipografías y entrada |
| `src/app.js` | Estado, navegación y gestos |
| `src/today.js` | Qué hojas trae cada día, sus diseños y grabados |
| `src/invitations.js` | Las 400 invitaciones, una por línea; se editan a mano |
| `src/camera.js` | La cámara y sus doce filtros |
| `src/device.js` | Cámara y micrófono reales, copias |
| `src/keep.js` | Lo que se guarda en el celular |
| `src/companions.js` | Luna, Sumi y Momo |
| `src/runtime.js` | Une la plantilla con el estado, sobre Preact |
| `sw.js` | Permite abrirla sin internet |
| `icons/` | El ícono y el logo (`kiri.webp`) |
| `assets/`, `fonts/` | Muestras y tipografías, ver [CREDITS.md](CREDITS.md) |

`sw.js` guarda una lista de archivos con una versión (`V`). Si cambias un archivo a mano, cambia también esa versión para que los celulares reciban lo nuevo.

## Cómo elige Today

Cada día trae tres hojas. Se eligen dentro del teléfono, sin internet ni IA, según:

- la fecha y la estación del lugar donde está el teléfono (cerca del ecuador no usa estaciones),
- si es fin de semana,
- lo que ya guardaste: si juntas varias puertas, a veces te pregunta por ellas; si llevas días sin grabar un sonido, te pide uno,
- lo que ya salió, para no repetir.

Las nuevas hojas usan fotografías de detalles cotidianos, seleccionadas por tema en `goes()` de `src/today.js` y acreditadas en `credits.html`. Si no hay una imagen pertinente, la hoja usa tipografía o un grabado relacionado. Los archivos originales se conservan para que las hojas ya guardadas sigan abriendo.

Observe, Listen o Write abren la cámara en el modo correcto, y lo que guardes queda unido a la hoja. Las hojas que conservas están en Archive, en Leaves.

El título y las etiquetas de un hallazgo se pueden cambiar después: ábrelo en Archive y toca *Edit*. Las etiquetas deciden en qué cajones de Species aparece.

## Qué falta

- Probarla con calma en un iPhone real: cámara, micrófono, video y uso sin internet.
- Explore para cualquier ciudad a partir de una frase. Hoy hay siete ciudades; en el resto ofrece caminatas libres.

## Pruebas

```
for t in tests/*.mjs; do node $t; done
```

### Explore — editorial city guides

Explore keeps 42 verified reference destinations in seven offline city packs: Hangzhou, Madrid, Barcelona, Lisbon, London, Dublin and Bogotá. Pick a city/area, a perspective and the amount of observation time; the ranking favours that perspective, visit duration, approximate local area and variety against recent completed walks. Five-minute sessions and unsupported locations use free detours. Travel time, live opening hours and turn-by-turn routes are not estimated; named tickets link to official information and map search. A one-time optional location lookup is processed locally; precise device coordinates are not persisted or uploaded. Saved tickets retain the chosen perspective and time, and active walks survive reopening, pause/resume and link captures to their archive contact sheet. Photos are actual place references, not personal discoveries. See CREDITS.md. The archive is still device-local, not cross-device cloud sync.
