# Kiri 霧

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
| `src/camera.js` | La cámara y sus doce filtros |
| `src/device.js` | Cámara y micrófono reales, copias |
| `src/keep.js` | Lo que se guarda en el celular |
| `src/companions.js` | Luna, Sumi y Momo |
| `src/runtime.js` | Une la plantilla con el estado, sobre Preact |
| `sw.js` | Permite abrirla sin internet |
| `icons/` | El ícono y el logo 霧 (`kiri.svg`) |
| `assets/`, `fonts/` | Muestras y tipografías, ver [CREDITS.md](CREDITS.md) |

`sw.js` guarda una lista de archivos con una versión (`V`). Si cambias un archivo a mano, cambia también esa versión para que los celulares reciban lo nuevo.

## Qué falta

- De dónde salen las invitaciones de Today: hoy son tres hojas que se turnan.
- Explore tiene lugares de muestra; aún no busca lugares reales ni usa tu ubicación.
- Crear tus propias colecciones en Species.
