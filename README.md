# YOUNG COFFEE — Sitio web

Sitio de YOUNG COFFEE en **Astro 7** (estático, sin integraciones externas ni dependencias adicionales), con la dirección visual **“Escena Papel”** aplicada a Inicio (`/`) y Menú (`/menu`), y **carrito de WhatsApp funcional** con personalización por producto, totales y mensaje de pedido prellenado.

> **Escena Papel** es la dirección elegida tras comparar las propuestas de diseño: toma la dirección artística y la estructura de “Escena Young” (cartel urbano: Unbounded, sello giratorio, marquesina, tarjetas inclinadas, filtro de categorías) y la pinta con la paleta y distribución de color de “Editorial Copilco” (papel crema dominante, tinta café, naranja y dorado como bloques y acentos).

> Fuente de contenido: `Contexto_negocio.md` y `Direccion_diseno.md` (datos ficticios de prototipo; validar antes de publicar). Los originales de la raíz no se modificaron.

## Comandos

```bash
npm install        # instalar dependencias (Astro + validadores)
npm run dev        # servidor de desarrollo (http://localhost:4321)
npm run build      # compilar a dist/
npm run preview    # servir la compilación
npm run check      # validación de Astro + TypeScript (astro check)
```

Dependencias: `astro` (framework) y, solo para validación, `@astrojs/check` y `typescript`. No hay React, Tailwind ni librerías de UI.

## Despliegue en Cloudflare (Workers)

El sitio es **100 % estático** (Astro `output: "static"`): no usa adaptador de Cloudflare ni Worker de SSR. La raíz incluye `wrangler.jsonc` con:

```jsonc
{
  "name": "young-coffee",
  "compatibility_date": "2026-12-18",
  "assets": { "directory": "./dist" }
}
```

Así, `npm run build` genera `dist/` y `wrangler deploy` (el comando que ejecuta Cloudflare Workers Builds) publica esa carpeta como **assets estáticos**, sin buscar un entry-point de Worker. El archivo evita que Wrangler intente autoconfigurar el proyecto con `astro add cloudflare` (que en un sitio estático no genera `_worker.js` y terminaba en `Missing entry-point to Worker script or to assets directory`). Para desplegar manualmente: `npm run build` y luego `npx wrangler deploy` (o `npx wrangler deploy --dry-run` para validar sin publicar).

En Cloudflare Workers Builds el proyecto debe apuntar a la rama `main` y desplegar el último commit (que incluye `wrangler.jsonc`). Si el log del build muestra `Configuring project for Astro with "astro add cloudflare"` y luego el error `Missing entry-point to Worker script or to assets directory`, ese build corrió sin `wrangler.jsonc` (un commit anterior o un “Retry” de un build viejo): lanza un deploy nuevo desde el último commit de `main`. Como alternativa que salta la autoconfiguración de Wrangler, en la configuración de builds del Worker puedes fijar el **Deploy command** a `npx wrangler deploy --assets=./dist --name=young-coffee --compatibility-date=2026-12-16`.

## Páginas

| Ruta | Secciones (en orden) |
| --- | --- |
| `/` | Header · Hero · Marquesina · Presentación (`#nosotros`) · Productos destacados (`#destacados`) · Promociones (`#promociones`) · Experiencia (`#experiencia`) · Ubicación (`#ubicacion`) · CTA final · Footer |
| `/menu` | Header · Introducción · Filtro por categorías · Catálogo de productos (5 categorías, 26 productos) · Personalización (`#personalizacion`) · Carrito (`#carrito`) · Pedidos y modalidades de atención (`#pedidos`) · Footer |

Header, footer, `<head>` (SEO, canonical, Open Graph, favicon) y el ajuste de altura del header para elementos sticky se comparten mediante `src/layouts/BaseLayout.astro`.

## Estructura del proyecto

```text
├── Contexto_negocio.md / Direccion_diseno.md   # Documentos originales (intactos)
├── Logotipo.png, Menu.png, hub_*.jpg, producto_*.jpg, nueva_imagen.jpg  # Originales (intactos)
├── astro.config.mjs, package.json, tsconfig.json, wrangler.jsonc  # wrangler.jsonc: deploy estático en Cloudflare Workers
├── _archivo/                    # Archivo local fuera del build (ignorado por git):
│                                #   Fase 1 estructural + propuestas A/B/D y comparador
├── public/
│   ├── fonts/                   # Unbounded y Karla (woff2 variables, subconjunto latino)
└── src/
    ├── assets/images/           # Copias de los originales (incl. nueva_imagen.jpg) + cutouts/producto_2..27.png
    │                            # + plates/producto_23..27.webp (recortes de plato solo del producto de panadería)
    ├── layouts/BaseLayout.astro # <head>, skip-link, Header, <main>, Footer, script de altura
    ├── pages/index.astro        # Inicio
    ├── pages/menu.astro         # Menú
    ├── styles/global.css        # Estilos base y de escritorio (prefijo yc-, tokens --yc-*)
    ├── styles/mobile.css        # Adaptación móvil editorial (≤ 767.98px) + navegación en hoja inferior
    ├── components/
    │   ├── layout/              # Header.astro (incluye botón y hoja de navegación móvil), Footer.astro
    │   ├── ui/Icon.astro        # Set de iconos SVG propios (trazo 1.8)
    │   ├── home/                # Hero, Marquee, About, FeaturedProducts, Promotions,
    │   │                        # Experience, Location, CallToAction
    │   ├── menu/                # MenuIntro, CategoryFilter, ProductCatalog, Personalization, OrderInfo
    │   └── cart/                # Cart, CartItem, CartSummary, Customizer (diálogo de personalización)
    ├── data/                    # site, contact, menu, promotions, experience, ordering,
    │                            # navigation, media
    ├── lib/
    │   ├── cart.ts              # Lógica pura del carrito: líneas, opciones, totales, persistencia
    │   └── whatsapp.ts          # Mensaje del pedido y URL wa.me (funciones puras)
    ├── scripts/cart.ts          # Capa DOM: tarjetas, diálogo, carrito, contador, toast y sincronización
    ├── types/cart.ts            # Contratos y ganchos data-cart-* / data-customizer*
    └── utils/format.ts          # formatPrice() → "$68 MXN"
```

## Dirección visual “Escena Papel”

- **Paleta y pesos:** papel crema `#FFF3DF` como base; tinta café `#45200F` / `#240E05` para texto y bloques oscuros; naranja `#FF6500` y dorado `#FFB51B` como bloques y acentos (marquesina naranja, sección de destacados dorada, personalización naranja, tarjetas de color); `#A43C00` solo para iconos/acentos sobre crema. Tokens en `src/styles/global.css` (`--yc-*`).
- **Tipografía:** Unbounded (exhibición, títulos y botones/posters) + Karla (lectura), autoalojadas en `public/fonts/`.
- **Recorrido de Inicio:** hero fotográfico a sangre con titular en tres líneas, chips dorados, botones píldora y sello giratorio → marquesina naranja → presentación en crema con destacado naranja, ficha editorial de datos (Est. 2024 · Copilco, Coyoacán · 28 personas · Wi-Fi gratuito · A minutos de CU, sin píldoras), bloque de historia en tinta con la fotografía de la barra (`nueva_imagen.jpg`) e índice numerado de diferenciadores (sin chips ni checks) → productos destacados sobre dorado con tarjetas crema inclinadas (placas naranja/tinta) → promociones en crema con banner Friday Mood sobre `hub_movil/escritorio_2` y tarjetas naranja/dorado/tinta/clara (Promo Student, Coffee Combo, Lunes de Mocha y Jueves de Cold Brew) → experiencia con tres tarjetas de ambientes (tinta/clara/naranja, solo título y descripción, sin iconos) y chips de características → ubicación en tinta con tarjeta de horarios crema, píldoras de contacto (sin la URL del sitio), botones de Instagram, Facebook y TikTok y mapa interactivo de Google Maps embebido → CTA final fotográfico → footer tinta con wordmark gigante.
- **Recorrido de Menú:** intro dorada con destello, barra de filtros fija sobre crema, catálogo de tarjetas crema con placas dorada/naranja y recorte fotográfico para los 26 productos, personalización sobre naranja, carrito sobre crema (panel claro + resumen tinta + botón naranja) y pedidos en tinta con tabla de servicios, proceso y métodos de pago.
- **Interacción:** filtro real de categorías en el menú, sello y marquesina en movimiento, tarjetas que se enderezan al pasar el cursor, header y filtros fijos; todo respeta `prefers-reduced-motion`. El script de filtro solo alterna `hidden`/`aria-pressed`; sin él, todas las categorías permanecen visibles.
- **Logotipo:** `Logotipo.png` recortado por CSS únicamente en su relleno crema (sin alterar proporciones ni composición); en el footer va sobre una placa crema.

## Adaptación móvil editorial (teléfono)

La versión de escritorio no se modificó visualmente. La composición para teléfono vive en `src/styles/mobile.css` (importada después de `global.css`), casi toda dentro de `@media (max-width: 767.98px)`, y replantea cada sección en lugar de reducirla:

- **Navegación:** cuando la barra superior de escritorio oculta la navegación (≤ 1119.98px) aparece un botón de menú que abre una hoja inferior (`<dialog>`) con índice numerado 01–06, «Ver menú completo» y WhatsApp. En teléfono la cabecera cabe desde 320 px (logo, Menú, carrito y menú). La hoja usa `dvh`, `env(safe-area-inset-bottom)`, bloqueo de scroll y cierre por Escape, fondo o enlace.
- **Inicio:** hero en tres actos (titular → foto enmarcada con sello giratorio → ficha dorada), ficha de datos en dos columnas, historia como impresión fotográfica montada sobre el bloque de tinta, destacados con una pieza de portada + tres piezas horizontales alternadas y desfasadas, promociones con Friday Mood en el mismo formato de escritorio llevado a escala vertical: una sola pieza fotográfica con el texto sobre el velo dorado, que se disuelve antes de la tapa para que la copa se vea completa, Promo Student inclinada, Coffee Combo como ticket horizontal con precio-sello y Lunes de Mocha / Jueves de Cold Brew como par de días (apilados y escalonados ≤ 359.98px), experiencia con tres escenas numeradas superpuestas y características como ficha de dos columnas, ubicación con redes en tres fichas, CTA con foto más visible y pie con horarios alineados y wordmark apilado (YOUNG sólido / COFFEE en contorno a la derecha).
- **Menú:** introducción compacta con destello, filtros deslizables de borde a borde (al elegir categoría en teléfono se lleva bajo las barras fijas; en escritorio no cambia el comportamiento), catálogo como carta editorial: filas compactas con recorte en plato circular dorado/naranja, nombre, descripción, etiquetas, precio y acciones; los 5 productos de panadería usan en el plato móvil un recorte propio solo del producto (sin la bolsa de papel), `src/assets/images/plates/producto_23..27.webp`, para que el pan se vea grande y nítido (en escritorio se conserva el recorte general con bolsa); los 4 productos destacados se vuelven fichas doradas inclinadas dentro de la lista. Personalización en ficha de dos columnas con leche y tamaño a ancho completo. Carrito con líneas en cuadrícula (cantidad y subtotal en una fila, eliminar arriba a la derecha), resumen y CTA a ancho completo. Pedidos: la tabla de servicios se convierte en fichas apiladas y el proceso deja de recortarse. El diálogo de personalización pasa a hoja inferior con pie fijo para el precio y los botones.

Validación móvil: `check-overflow.js` sin fallos ni avisos en `/` y `/menu` (320, 360, 375, 390, 430, 600, 667, 700, 767, 768, 769, 820, 1024, 1280, 1440 px); pruebas Playwright en 320, 390 y 768 px de la hoja de navegación (apertura, cierre por fondo, navegación por enlace), filtro de categorías, diálogo de personalización con opciones, carrito con dos líneas y total, sin errores de consola. En 1440 px las secciones de Inicio se compararon píxel a píxel contra la versión previa (solo cambian la marquesina en movimiento y 7 píxeles de interletraje en el pie). Tras el ajuste de Friday Mood (versión móvil de una sola pieza, como en escritorio, con la bebida visible) y panadería: los 26 productos cargan su imagen en 320, 390 y 1440 px sin errores de consola; en teléfono los 5 panes usan el recorte de plato 340×340 (`plates/`) y en escritorio el corte general con bolsa; el escritorio de Inicio permanece igual (salvo animaciones en movimiento).

## Datos, medios y contenido

- **Menú real:** 5 categorías (Espresso & Coffee 6, Iced Coffee 5, Frappés & Specials 5, Non-Coffee 5, Bakery & Snacks 5) = **26 productos** con `id`, `name`, `categoryId`, `description`, `price`, `image`, `available`, `variants`, `featured` y `featuredDescription`. **6 opciones de personalización** globales y **5 promociones**: Promo Student, Coffee Combo y Friday Mood provienen de `Contexto_negocio.md`; **Lunes de Mocha** (Mocha Latte a $52 MXN) y **Jueves de Cold Brew** (Cold Brew a $49 MXN) son ofertas de día de la semana inventadas para el prototipo a petición del cliente y sustituyen a Loyalty Card y Temporadas. Los componentes solo consumen `src/data/`.
- **Fondos:** `hub_escritorio_1.jpg` / `hub_movil_1.jpg` → Hero; `hub_escritorio_2.jpg` / `hub_movil_2.jpg` → Promociones (Friday Mood); `hub_escritorio_3.jpg` / `hub_movil_3.jpg` → CTA final.
- **Recortes de producto:** `src/assets/images/cutouts/producto_2..27.png` derivados de las fotografías (los 4 originales con relleno por inundación del fondo claro + suavizado de borde; los 22 nuevos con rembg/U2Net, limpieza de componentes y recorte al contorno); se usan en los 4 productos destacados y en las 26 tarjetas del catálogo. Los 5 productos de panadería tienen además un recorte de plato (`src/assets/images/plates/producto_23..27.webp`, 340×340, fondo transparente) con solo el producto —sin la bolsa kraft—, que el catálogo muestra únicamente en teléfono mediante `<picture>` + `<source media="(max-width: 767.98px)">`; en escritorio se sigue usando el recorte general. Los originales `producto_*.jpg` quedan intactos. `Menu.png` no se usa (miniatura genérica de 140×140 px, ilegible y ajena al negocio).
- **Fotografía de historia:** `nueva_imagen.jpg` (aportada por el cliente, original en la raíz intacto; copia en `src/assets/images/`) se muestra en el bloque “Nuestra historia” de Inicio mediante `storyPhoto` en `src/data/media.ts`, con «alt» descriptivo y pie de foto.
- **Fuentes propias:** `public/fonts/unbounded-latin.woff2` y `karla-latin.woff2` (los demás archivos de fuentes de las propuestas descartadas quedaron en `_archivo/`).

## Carrito de WhatsApp (funcional)

- **Agregar:** cada tarjeta (Inicio y Menú) tiene “Agregar” (producto base, sin personalización). Las **bebidas** (4 categorías, 21 productos) tienen además **“Personalizar”**, que abre un diálogo con las opciones globales definidas en `src/data/menu.ts`:
  - **Leche** (elección única): sin preferencia, entera o deslactosada (sin costo) o de avena (+$12 MXN).
  - **Extras** (independientes): shot adicional de espresso (+$15), jarabe (+$10, con sabor vainilla / caramelo / chocolate), crema batida (+$10) y tamaño grande (+$12).
  - **Panadería (5 productos):** sin personalización.
  - El precio del artículo se recalcula en vivo dentro del diálogo. Qué opciones aplican a cada producto es una regla del sitio (ver pendientes: el documento no la detalla).
  - **Vaso del producto en el diálogo:** a la derecha del título se muestra el recorte del producto que se está personalizando (placa dorada con círculo punteado en escritorio; plato circular compacto en teléfono), para que el cliente identifique a qué bebida le agrega las opciones. La URL del recorte optimizado (320 px, WebP, generado con `getImage` en `BaseLayout`) viaja en el catálogo JSON (`image`), se actualiza al abrir otro producto o al editar desde el carrito y es decorativa (`aria-hidden`), porque el nombre ya está en el título. No se montan los extras sobre la imagen.
- **Feedback:** el contador del header (`data-cart-count`) se actualiza en ambas páginas, el badge hace un rebote breve y aparece un toast con “Ver carrito”; el enlace del carrito lleva a `/menu#carrito`.
- **Sección `#carrito`:** cada línea muestra nombre, precio unitario con extras, etiquetas de personalización, cantidad (− / +, de 1 a 99), importe de la línea y un botón de **icono de basura rojo** para eliminarla (`aria-label="Eliminar … del carrito"`); debajo, “Vaciar carrito”. El resumen muestra **Artículos** y **Total** (suma de artículos; sin cargos de envío porque el pedido se recoge en la cafetería; no se muestra fila de subtotal).
- **Editar opciones desde el carrito:** las líneas de bebidas (productos personalizables) muestran “Editar opciones”, que reabre el diálogo de personalización precargado con las opciones guardadas (leche, extras y sabor del jarabe) y con el botón “Guardar cambios · $…”. Al guardar se actualiza esa línea conservando su cantidad, se recalcula el precio en vivo y el mensaje de WhatsApp; si la nueva configuración coincide con otra línea del carrito, ambas se fusionan sumando cantidades (tope 99). Los productos de panadería no muestran este botón.
- **Nombre y código de pedido para la barra:** el resumen del carrito pide el **nombre del cliente** (`[data-order-name]`, obligatorio, máx. 40 caracteres; se recortan espacios y se eliminan caracteres de control). Al pulsar “Finalizar pedido por WhatsApp” con nombre válido se genera un código con el formato **`DDMM-NOMBRE-LNLN`** (p. ej. `1812-JESSI-K7P4`): **día y mes de hoy** en `America/Mexico_City` (sin año), primer nombre en mayúsculas sin acentos (máx. 10 letras; si no tiene letras usa `CLIENTE`) y 2 letras + 2 números aleatorios intercalados, usando alfabetos sin caracteres ambiguos (24 letras sin I/O y 8 dígitos sin 0/1 → 36 864 combinaciones por nombre y día). Para baja probabilidad de repetición diaria, los códigos emitidos hoy se guardan en `localStorage` (`young-coffee:order-codes:v1`, se descartan los de días previos) y se evita repetir uno ya usado (hasta 30 intentos). El código se muestra al cliente en el panel **“Tu código de pedido”** del resumen, en un toast (“Tu código de pedido es …”) y —antes de pasar a WhatsApp— en una **ventana emergente** (`<dialog data-order-dialog>`) con el código grande, el nombre, “Volver” y **“Continuar a WhatsApp”**. Tanto el panel como la ventana tienen un **botón para copiar el código** al portapapeles (`[data-order-copy]`: botón “Copiar” en el resumen y “Copiar código” en la ventana; usa `navigator.clipboard` con alternativa `execCommand`, cambia a “¡Copiado!” con icono de check durante ~2 s y anuncia el resultado en una región `aria-live`; si el navegador bloquea el portapapeles muestra “No se pudo copiar”). WhatsApp solo se abre al pulsar “Continuar a WhatsApp” (o navegando en la misma pestaña si el navegador bloquea la ventana), con el mensaje que incluye el código y el nombre; el código va entre dobles asteriscos (`Código de pedido: **1812-JESSI-K7P4**`) para que **destaque en negritas en WhatsApp**. Si se cierra la ventana (“Volver”, la X o Esc), el panel del resumen conserva el código y, si el carrito y el nombre no cambiaron, al finalizar de nuevo se reutiliza el mismo; si el carrito cambia, el panel se oculta, la ventana se cierra y se genera otro código. El nombre no se persiste entre recargas.
- **Persistencia:** `localStorage` con la clave `young-coffee:cart:v1`; solo se guardan líneas mínimas `{ productId, quantity, optionIds, choices }`. Nombres, precios, personalizaciones y totales se derivan siempre del catálogo serializado desde `src/data/menu.ts`. Si el almacenamiento está corrupto o bloqueado, el carrito se vacía o funciona en memoria sin romper la página. Se sincroniza entre pestañas con el evento `storage`.
- **Finalizar por WhatsApp:** con artículos y nombre, el botón valida el nombre (si falta, muestra el error en línea, enfoca el campo y no abre nada), genera el código del pedido y abre la ventana emergente con el código; desde ahí, “Continuar a WhatsApp” arma el mensaje y abre `https://wa.me/<número>?text=…` en pestaña nueva (si el navegador bloquea la ventana, navega en la misma pestaña). Enter en el campo de nombre también abre la ventana del código. El carrito **se mantiene** después de abrir WhatsApp. El número sale de `contact.whatsapp.number` (`525519567264`, es decir 55 1956 7264 con prefijo +52; número proporcionado por el cliente). Solo se pide el nombre: la hora de recogida y las notas se confirman en el chat.
- **Mensaje generado** (ejemplo):

  ```text
  Hola, YOUNG COFFEE. Quiero hacer este pedido desde el sitio web:

  Código de pedido: **1812-JESSI-K7P4**
  Nombre: Jessica

  • 1 × Caramel Latte — $68 MXN
  • 1 × Croissant — $45 MXN
  • 2 × Iced Vanilla Latte — $180 MXN
     › Leche de avena (+$12 MXN)
     › Jarabe: Vainilla (+$10 MXN)

  Artículos: 4
  Total: $293 MXN

  Pedido para recoger en la cafetería; al llegar a la barra presentaré mi código de pedido. Quedo pendiente de la confirmación y del tiempo de preparación.
  ```

- **Arquitectura:** `src/lib/cart.ts` (store y funciones puras: normalización, claves de línea, snapshots, totales y `update()` para editar opciones), `src/lib/order-code.ts` (funciones puras del código de pedido: limpieza del nombre, token, sello `DDMM` de día y mes, sufijo aleatorio, generación sin repetir y registro diario en almacenamiento), `src/lib/whatsapp.ts` (mensaje con código + URL), `src/scripts/cart.ts` (única capa que toca el DOM; usa los ganchos `data-cart-*` / `data-customizer*` / `data-order-*` y la `<template>` documentados en `src/types/cart.ts`), `src/components/cart/Cart.astro` (incluye la ventana emergente del código), `Customizer.astro` (diálogo de personalización) y el resto de `src/components/cart/`. Sin dependencias nuevas. Sin JS, el menú y su filtro siguen funcionando y los botones “Personalizar” permanecen ocultos.

## Validación realizada

- `npm run check` (`astro check`): **0 errores, 0 advertencias, 0 sugerencias**.
- `npm run build`: **2 páginas** (`/` y `/menu`); el build no incluye `_archivo/` ni rutas de propuesta.
- **Pruebas de lógica del carrito (Node, 19/19):** líneas y fusión por configuración, precios con cada extra, una sola leche, opciones/variantes inválidas, producto inexistente, cantidades 1–99, eliminar/vaciar, persistencia y rehidratación, almacenamiento corrupto o bloqueado, fusión al rehidratar, `reload`, suscripción, mensaje de WhatsApp y URL codificada.
- **Pruebas del código de pedido (Node, 7/7):** limpieza del nombre (espacios, controles, tope 40), token del nombre (acentos, ñ, primer nombre, máximo 10, respaldo `CLIENTE`), sello `DDMM` de día y mes (sin año) en `America/Mexico_City` (incluido cambio de día UTC/CDMX), sufijo `LNLN` con alfabetos seguros, formato completo del código `DDMM-NOMBRE-LNLN`, evitación de códigos ya emitidos hoy y registro diario tolerante a almacenamiento corrupto o ausente.
- **Flujo de la ventana del código (Playwright, dev y producción):** al finalizar con nombre válido se abre la ventana emergente con el código y todavía no se abre WhatsApp; “Continuar a WhatsApp” abre `wa.me` con el código y el nombre en el mensaje; “Volver”, la X y Esc cierran la ventana y devuelven el foco al botón; al finalizar de nuevo sin cambios se reutiliza el mismo código; al cambiar el carrito o el nombre se oculta el código anterior y se genera uno nuevo; en móvil (390 y 320 px) la ventana es hoja inferior, con acciones apiladas y el código sin desbordes. Tanto el botón “Copiar código” de la ventana como el “Copiar” del panel copian el código al portapapeles, muestran “¡Copiado!” con icono de check y lo anuncian en una región `aria-live` (si el portapapeles está bloqueado muestran “No se pudo copiar”); el mensaje de WhatsApp lleva el código entre `**` para que se vea en negritas. El mapa interactivo de Google Maps se verificó en Inicio (iframe con título, `loading="lazy"` y enlace alternativo en el pie; sin desbordes en escritorio ni en 390 px).
- **QA de producción (`astro preview`):** ambas rutas 200; 26 productos con nombres, descripciones y precios exactos frente a `Contexto_negocio.md`; 26 botones Agregar y 21 Personalizar (panadería sin personalizar); catálogo JSON con 26 productos, 6 personalizaciones, 21 personalizables y número de WhatsApp; resumen con Artículos / Total y botón deshabilitado en vacío; anclas, assets, `alt`, canonical y Open Graph correctos; sin referencias a `/propuestas`.
- **E2E en navegador (Playwright, 1440 y 390 px, dev y producción):** agregar desde Inicio y Menú; personalizar (leche + extras + sabor) con precio en vivo ($68 → $80 → $105); fusión de configuración igual y separación de configuración distinta; ± cantidades con botones deshabilitados en 1 y 99; eliminar y vaciar; persistencia tras recargar y navegar entre Inicio y Menú; contador y `aria-label` del header; diálogo con título, precio en vivo y cierre; URL de WhatsApp con mensaje codificado y carrito intacto tras finalizar; sanitización de datos inválidos y recuperación de JSON corrupto; sin overflow horizontal, sin imágenes rotas y sin errores de consola.
- `impeccable detect` sobre la implementación final: sin avisos.

## Datos pendientes y por confirmar

1. **Fotografías de producto (22 generadas con IA):** los 26 productos ya tienen foto y recorte: 4 originales del proyecto (`producto_2..5.jpg`) y 22 imágenes ficticias generadas con IA (`producto_6..27.jpg`) a partir de los prompts de `Prompts_fotografias_productos.md`, con sus recortes transparentes en `src/assets/images/cutouts/`. Las 22 generadas son mockups de prototipo (el logo de vasos y bolsas lo aplicó el generador): sustituir por fotografía real del producto antes de publicar. No existe `producto_1.jpg`.
2. **Mapeo dudoso de fotos:** `producto_2` → Caramel Latte y `producto_3` → Iced Vanilla Latte son claros; `producto_4` → Coffee Frappé y `producto_5` → Chocolate Cream se infirieron por secuencia de archivos y orden de destacados; **confirmar** (la foto de `producto_5` parece una bebida caliente con arte latte).
3. **Variantes del logotipo:** solo existe `Logotipo.png`; faltan versiones oficiales (isotipo, monocromáticas, fondo transparente).
4. **`Menu.png`:** no es utilizable como menú; confirmar si existe un menú gráfico/PDF oficial.
5. **Fotografías del establecimiento:** solo existe `nueva_imagen.jpg` (dos baristas en la barra), usada en “Nuestra historia”; no hay imágenes de los ambientes de Experiencia, que sigue siendo solo texto.
6. **Mapa:** se integró un mapa interactivo de Google Maps embebido por búsqueda de la dirección (`contact.mapsEmbedUrl`, sin API key; `iframe` con `loading="lazy"` y título accesible) y el botón “Cómo llegar” abre la búsqueda en Google Maps. La dirección (`Av. Copilco 123, Copilco Universidad, Coyoacán, 04360, Ciudad de México`) es ficticia de prototipo y el perfil oficial de Google Maps / coordenadas siguen pendientes de confirmar; si se cuenta con API key o perfil propio, sustituir la URL del `iframe`.
7. **Redes sociales:** Instagram y TikTok usan URL derivada del handle; Facebook usa una URL ficticia creada para el prototipo (`https://www.facebook.com/youngcoffeemx`). Confirmar los enlaces oficiales antes de publicar.
8. **Teléfono / WhatsApp:** el número de WhatsApp es `55 1956 7264` (`contact.whatsapp.number` = `525519567264`, prefijo +52), proporcionado por el cliente y usado en botones, footer y carrito. El teléfono telefónico (`55 0000 1234`) sigue siendo el dato ficticio del documento; confirmarlo o igualarlo al de WhatsApp.
9. **Dominio:** `site` en `astro.config.mjs` usa `https://www.youngcoffee.mx` solo para canonical/Open Graph; la URL del sitio ya no se muestra como dato de contacto en Ubicación ni en el footer.
10. **Aplicabilidad de personalizaciones (carrito):** el documento no detalla qué opciones aplican a cada producto. Regla actual: las 6 opciones están disponibles para las 21 bebidas y ninguna para los 5 productos de panadería; “leche” es elección única (sin preferencia / entera o deslactosada / avena) y el jarabe pide sabor (vainilla, caramelo o chocolate). **Confirmar** reglas reales (p. ej., si el shot adicional solo aplica a bebidas con espresso).
11. **Datos del cliente y código de pedido:** el sitio pide el nombre (obligatorio) y genera el código en el navegador (fecha + nombre + sufijo aleatorio); no hay servidor que registre los códigos ni que valide su unicidad global, así que la garantía de no repetición se limita a los códigos recordados en el mismo navegador (la probabilidad de coincidencia entre dispositivos distintos con el mismo nombre y día es baja: 1 entre 36 864 por intento). No se piden hora de recogida ni notas: se confirman en el chat. Confirmar si se requieren campos adicionales o validación en servidor.
12. **Disponibilidad y variantes:** todos los productos figuran “Disponible” y sin variantes (`variants: []`); el documento no define lo contrario.
13. **Contenido no usado:** testimonios y calificación simulada (§9), preguntas frecuentes (§12), mensajes comerciales y palabras clave SEO secundarias siguen disponibles en `Contexto_negocio.md` para fases futuras.
14. **Datos ficticios:** dirección, teléfonos, horarios, precios, promociones, servicios y redes deben validarse antes de publicar.
15. **Anotación en el documento:** dentro de Promo Student aparece la línea `<Nombre de promoción ficticia>`; se omitió del sitio.
16. **Archivo local:** `_archivo/` guarda la Fase 1 estructural, las propuestas A/B/D, el comparador y las fuentes no usadas. No entra al build ni al control de versiones (`.gitignore`); puede eliminarse si no se necesita como referencia.

## Próximas fases sugeridas

1. **Datos reales del negocio:** confirmar número de WhatsApp, reglas de personalización por producto, fotos del local y de los productos faltantes, mapa y logotipo.
2. **Mejoras opcionales del pedido:** campos de hora de recogida/notas, recordar el nombre entre recargas, elección consumo en establecimiento vs. para llevar, o limpiar el carrito automáticamente tras enviar (hoy se mantiene).
3. **Pulido de producción:** páginas legales, analítica, optimización de imágenes/fuentes y despliegue.
