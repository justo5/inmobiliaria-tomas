# Andrada Propiedades

Sitio web para una inmobiliaria hecho con Angular 21 (standalone components, signals, rutas lazy) y yarn.

## Comandos

```bash
yarn install
yarn start        # http://localhost:4200
yarn build        # salida en dist/paginatomas
```

> Angular CLI 21 funciona con Node 20.19+, 22.12+ o 24+.

## Qué editar primero

| Qué | Dónde |
| --- | --- |
| Nombre, teléfonos, WhatsApp, dirección, redes, coordenadas del mapa | `src/app/core/site.config.ts` |
| Propiedades (disponibles y vendidas) | `src/app/data/properties.ts` |
| Colores y tipografía | variables `:root` en `src/styles/_base.scss` |
| Título / meta description | `src/index.html` |
| Logo (header y footer) | `public/img/logo.webp` y `public/img/logo-claro.webp` (versión para fondo oscuro), configurados en `SITE.logo` / `SITE.logoLight` |
| Paleta (marino, celeste y dorado del logo) | variables `:root` en `src/styles/_base.scss` |
| Favicon | `public/favicon.ico`, `apple-touch-icon.png`, `icon-512.png` |
| Texto de "Nuestra historia" | `src/app/data/story.ts` |
| Número que recibe "Dejanos tu búsqueda" | `SITE.whatsapp.busquedas` |
| Fotos de la costa (hero, banners, búsqueda) | `public/img/costa/` (si se cambian, actualizar el crédito del footer) |

Los datos pendientes están marcados con `TODO [COMPLETAR …]` o `[PEGAR …]`: `grep -rn "TODO \[" src`.

Para cargar una propiedad real: fotos en `public/img/properties/<carpeta>/01.jpg, 02.jpg…` y copiar la plantilla de `src/app/data/properties.ts`. `price` y `area` pueden quedar en `null` hasta tener la ficha.

Animaciones: `appReveal` (aparecer al hacer scroll) y `appParallax` (fondos) en `src/app/shared/motion/`. Para que un bloque no se anime, sacale el atributo `appReveal`.

Para mostrar fotos reales, agregá `image: 'https://…'` a la propiedad; sin `image` se muestra un placeholder por tipo. Para sumar más fotos a la galería del detalle, agregá `images: ['https://…', …]` (la portada es `image`).

## Estructura

```
src/app/
  core/      config del sitio, modelo, servicio de búsqueda, helper de WhatsApp
  data/      propiedades de ejemplo
  layout/    header, footer, botón flotante de WhatsApp
  shared/    icon, property-card, search-box
  pages/     home, listing (ventas y alquileres), map, valuation, about, contact
src/styles/  tokens/base, ui, layout, pages
```

## Notas

- Los filtros viven en la URL (`/ventas?tipo=casa&ciudad=La%20Plata`), así que se pueden compartir.
- El filtro de precio está en USD: las publicaciones en pesos no entran cuando se elige un rango.
- Los formularios de Tasación y Contacto no tienen backend: arman el mensaje y abren WhatsApp.
- El mapa usa el embed de OpenStreetMap (sin API key).
# inmobiliaria-tomas
