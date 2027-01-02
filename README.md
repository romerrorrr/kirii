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

Fotos, sonidos, notas y caminatas se guardan solo en tu celular, en la base de datos de la app. No hay servidor ni cuenta, y este repositorio no las recibe. La única conexión opcional es con Illumi: si pegas su llave en el Studio, Kiri lee (nunca escribe) lo que mandaste desde allá, y la llave se queda en el teléfono. Si borras la app, se borran. En **Settings → Save a copy of everything** sacas un archivo con todo, y con **Bring a copy back** lo recuperas.

## Probarla en un computador

```
npx serve .
```

Cada pantalla se abre directo con su nombre: `#today`, `#dial` (Explore), `#tickets`, `#capture`, `#archive`, `#species`, `#studio`, `#pets`.

## Qué hay

| Archivo | Qué contiene |
| --- | --- |
| `src/template.html` | Las pantallas |
| `src/styles.css`, `src/shell.css` | Estilos, tipografías y entrada |
| `src/app.js` | Estado, navegación y gestos |
| `src/explore-lenses.js`, `src/explore.js` | Los lugares y cómo los elige cada perspectiva |
| `src/plates.js` | Los dibujos en código de Explore |
| `src/print.js` | Imprime una foto con dos tintas en el celular: un filtro por cada lente de Explore |
| `src/tiles.js` | Las piezas de Today: qué hay hoy en la ciudad, una imagen y una línea por cosa |
| `src/photos.js` | Qué fotos hay y de quién son |
| `src/today.js` | Qué hojas trae cada día, sus diseños y grabados |
| `src/invitations.js` | Las 400 invitaciones, una por línea; se editan a mano |
| `src/local.js` | La temporada de cada ciudad con su propio calendario: 24 términos solares en Hangzhou, 72 temporadas en Tokio, mes a mes en las demás |
| `src/weeks.js` | La lámina de la semana: qué fue, cómo se compone y cómo se imprime |
| `src/atlas.js` | El mapa dibujado de tus hallazgos y el nombre de sus colores |
| `src/shelf.js` | Lo que el archivo devuelve: semanas, copias, búsqueda y mapa |
| `src/almanac.js` | Qué clase de día es: sol, luna, las 72 microtemporadas, mercados y lo que está en su mejor momento |
| `src/seasons.js` | Lo que pasa ahora: qué hay en el mercado, fechas que vienen, estrellas fugaces y eclipses, tu sombra, el color de estos diez días, la palabra de la estación y el día bueno para empezar |
| `src/guide.js` | Los seis tipos de cada cajón de Species y para qué sirve cada filtro |
| `src/patterns.js` | Lo que dicen tus días cuando se leen juntos |
| `src/studio.js`, `studio/` | El Studio: el cuarto en 3D, la pared, los darumas y las mesas. `studio/src/` es el código del cuarto |
| `src/table.js` | La mesa: dibujos, enlaces, fotos, videos y sonidos, y cómo se ordenan |
| `src/illumi.js` | Lo que llega de Illumi |
| `src/camera.js` | La cámara y sus doce filtros |
| `src/device.js` | Cámara y micrófono reales, copias |
| `src/keep.js` | Lo que se guarda en el celular |
| `src/companions.js`, `src/perches.js` | Luna, Sumi y Momo, y dónde se pueden parar |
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

## Qué sabe cada pestaña

- **Today** dibuja el día de la ciudad elegida: salida y puesta del sol, hora dorada, luna, mercados de hoy, lo que está en temporada y la microtemporada (una de las 72 del almanaque japonés, unos cinco días cada una). Algunos días la tercera hoja sale de ahí. También dice qué fecha viene, qué se ve en el cielo, qué está bueno en el mercado, el color de estos diez días y qué tan larga es tu sombra.
- **Capture** dice qué luz hay en este minuto y qué filtro le va; al tocar el nombre de un filtro cuenta para qué sirve y propone un ejercicio. Desde el color de estos días, en Today, se abre buscando ese color. En Sound dice qué se puede oír a esta hora, y en Note trae la palabra de la estación.
- **Species** es una guía de campo: seis tipos por cajón para encontrar, qué tiene que ver ese cajón con el día de hoy y dos lugares de tu ciudad donde buscar.
- **Today, los domingos**, trae la lámina de la semana. Se puede guardar, mandar o imprimir de otra forma. Todas quedan en Archive, en Patterns.
- **Today avisa** cuando hay doce cosas nuevas sin copia, o tres que llevan dos semanas. En Settings se ve la última copia.
- **Archive → Search** busca por palabra, color, ciudad y tipo. **Archive → Map** pone cada hallazgo donde estaba su caminata, o en su lugar exacto si activas *Remember where things were*. La ubicación solo vive en el teléfono y en las copias que tú guardes.
- **Archive → Patterns** lee tus hallazgos juntos: a qué hora miras, los colores de tus días, qué repites y qué falta. Empieza con cinco hallazgos.
- **Studio** es el taller que nació en Illumi. Los hallazgos con foto se cuelgan solos en la pared, cada caminata terminada y cada hoja respondida deja un daruma pequeño, y cada proyecto es un daruma grande con su mesa: se le pinta un ojo al empezar y el otro al terminar. *Tidy up* devuelve a su sitio los darumas que moviste. En la mesa caben hallazgos, palabras, dibujos, enlaces, fotos, videos y sonidos. El cuarto pesa unos 9 MB y solo se descarga la primera vez que se abre.

## Illumi

En [Illumi](https://github.com/romerrorrr/illumi) cada referente, imagen y frase subrayada tiene un botón, “Llevar a Kiri”. Aquí llegan al Studio: **Projects → From Illumi**, donde se pega una vez la misma llave que usa Illumi. El cierre de una ruta, un tema del gusto o el proyecto del año llegan como proyectos nuevos, con la mesa puesta.

## Cómo se construye el cuarto

`studio/room.js` sale de `studio/src/` y necesita `three` (0.188) y `cannon-es`:

```
npx esbuild studio/src/fuente.js --bundle --format=esm --minify --legal-comments=none --outfile=studio/room.js
```

## Pruebas

`node tests/<nombre>.mjs` corre cada una. La del espíritu del cuarto se empaca antes:

```
npx esbuild tests/spirit.mjs --bundle --platform=node --format=esm --outfile=/tmp/spirit.mjs && node /tmp/spirit.mjs
```

## De dónde salen los datos

Las microtemporadas se calculan con la posición del sol y se compararon con las fechas de [nippon.com](https://www.nippon.com/en/features/h00124/); la luna, con las tablas del [Observatorio Naval de EE. UU.](https://aa.usno.navy.mil/calculated/moon/phases?year=2027) (menos de 20 minutos de diferencia).

## Qué falta

- Probarla con calma en un iPhone real: cámara, micrófono, video y uso sin internet.
- Explore para cualquier ciudad a partir de una frase. Hoy hay ocho ciudades; en el resto ofrece caminatas libres.

## Pruebas

```
for t in tests/*.mjs; do node $t; done
```

### Explore: siete perspectivas, siete programas distintos

Explore tiene 174 lugares en ocho ciudades (Hangzhou, Madrid, Barcelona, Lisboa, Londres, Dublín, Bogotá y Tokio). Cada lugar pertenece a una sola perspectiva, así que girar el dial cambia los lugares y no solo el texto. Solo si eliges una zona pequeña se completa con guías generales:

| Perspectiva | Qué da de cada lugar |
| --- | --- |
| Architect | Cuándo se construyó, quién, de qué está hecho |
| Filmmaker | La hora de la luz de hoy, calculada en el teléfono, un encuadre y una toma |
| Collector | Una serie que completar y cuál es la rara; sabe qué día hay mercado |
| Designer | El problema, la respuesta y desde cuándo |
| Archaeologist | Qué fue, qué es y qué rastro queda |
| Naturalist | La temporada, qué mirar y qué escuchar; sabe en qué mes estamos |
| Wanderer | Dónde empezar, una regla y cuándo parar |

Las caminatas libres (5 minutos, otras ciudades o una habitación) también son distintas en cada perspectiva: 21 en total.

- `src/explore-lenses.js`: los lugares de cada perspectiva. Para agregar uno, copia una línea; cada uno lleva el enlace a su fuente.
- `src/explore-cities.js`: los primeros 42 lugares.
- `src/plates.js`: los dibujos. Son código, no imágenes generadas. Casi todo Explore usa dibujos.
- `src/photos.js` y `assets/ph/`: las fotos libres de Wikimedia Commons que el celular imprime con dos tintas, en los lugares cuyos dibujos se parecían demasiado (Collector y Walker), en las caminatas libres y en Today. Autores y licencias en `CREDITS.md`.
- `src/explore.js`: cómo se elige. Primero los lugares de la perspectiva; pesan la duración, la cercanía, el mercado o la temporada de hoy, y lo que ya caminaste.

No estima rutas, traslados ni horarios en vivo. La ubicación es opcional, se usa una sola vez en el teléfono y no se guarda. Los tickets guardados conservan su perspectiva y su duración.
