# Kiri 霧

Un compañero de bolsillo para mirar mejor lo cotidiano: una hoja de calendario con una observación al día, caminatas cortas, una cámara y un archivo de las cosas que encuentras.

Esto es el **prototipo navegable**. El diseño y los gestos funcionan, pero el contenido todavía es de muestra.

## Verlo

No hay que instalar ni compilar nada. Solo necesita un servidor estático:

```
npx serve .
```

Cada pantalla se abre directo con su nombre en la dirección: `#today`, `#dial` (Explore), `#tickets`, `#walk`, `#capture`, `#print`, `#archive`, `#species`, `#col`, `#item`, `#pets`.

## Qué hay

| Archivo | Qué contiene |
| --- | --- |
| `src/template.html` | Las pantallas |
| `src/styles.css` | Tipografías, colores base y animaciones |
| `src/app.js` | Estado, navegación y gestos |
| `src/camera.js` | La cámara y sus filtros: Clear, Pixel, Ascii, Cloud, Ink, Thread y Fog |
| `src/companions.js` | Luna, Sumi y Momo: dibujo, movimiento y personalidad |
| `src/runtime.js` | Une la plantilla con el estado, sobre Preact |
| `assets/` | Fotos de muestra, con sus autores en [CREDITS.md](CREDITS.md) |

## Qué falta

- Nada se guarda al recargar la página.
- La cámara usa fotos de muestra o una foto elegida por ti; aún no abre la cámara del teléfono.
- El sonido, la ubicación, los lugares y el mapa son simulados.
- Explore para cualquier ciudad y las funciones con IA vienen después.
