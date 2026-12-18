# Prompts de fotografía — Productos sin foto de YOUNG COFFEE

> **Estado:** las 22 imágenes ya fueron generadas con estos prompts e integradas al sitio (`producto_6.jpg`…`producto_27.jpg` en la raíz y en `src/assets/images/`, con sus recortes transparentes en `src/assets/images/cutouts/` y su registro en `src/data/media.ts`). Este documento se conserva como referencia para regenerarlas o sustituirlas.

Este documento reúne un **prompt listo para copiar y pegar** por cada uno de los **22 productos del menú que no tenían fotografía**, con el **nombre de archivo** al que corresponde cada imagen.

Los otros 4 productos ya tienen foto y **no se incluyen aquí** (no las regeneres para no romper la consistencia):

| Archivo existente | Producto | ID en el sitio |
| --- | --- | --- |
| `producto_2.jpg` | Caramel Latte | `caramel-latte` |
| `producto_3.jpg` | Iced Vanilla Latte | `iced-vanilla-latte` |
| `producto_4.jpg` | Coffee Frappé | `coffee-frappe` |
| `producto_5.jpg` | Chocolate Cream | `chocolate-cream` |

> `producto_1.jpg` no existe ni se usa. Los nuevos archivos continúan la numeración: **`producto_6.jpg` a `producto_27.jpg`**.

---

## Cómo usar estos prompts

1. **Adjunta `Logotipo.png` como imagen de referencia** en tu generador (GPT Image / ChatGPT, Gemini, Firefly, Flux Kontext, Midjourney como image prompt, etc.). Todos los prompts indican que el logo debe tomarse de esa referencia sin rediseñarlo.
2. **Copia y pega el prompt completo** de cada producto (están en inglés porque los generadores suelen interpretarlos mejor; el contexto y los datos están en español).
3. **Formato de salida:** JPG, **1920 × 1280 px** (proporción 3:2, igual que `producto_2..5.jpg`), fondo **blanco puro `#FFFFFF`**, producto centrado y completo con margen amplio.
4. **Guarda cada imagen con el nombre exacto** indicado en su encabezado (`producto_6.jpg`, `producto_7.jpg`, …).
5. **El logo no se altera:** mismas proporciones, colores y composición; solo se imprime sobre el vaso o bolsa, siguiendo ligeramente la curva de la superficie. No debe aparecer ningún otro texto, precio ni etiqueta.
6. Si tu generador no permite adjuntar la referencia, genera el vaso con el frente limpio y coloca `Logotipo.png` después en un editor (Canva, Illustrator, Photoshop) con una ligera deformación de perspectiva.

**Evitar siempre (negative prompt / indicaciones):**
`manos, personas, popotes/straws, texto adicional, precios, etiquetas, marcas de agua, fondos con objetos o paisajes, logo deformado, logo con letras mal escritas, logo cortado, logo con colores cambiados, vasos opacos, iluminación plana, sombras duras`

**Después de generar las fotos:**

- Los archivos originales nuevos van en la **raíz** del proyecto (como `producto_2..5.jpg`, que no se modifican).
- Para que se vean en el sitio hay que copiarlos a `src/assets/images/`, registrarlos en `src/data/media.ts` (`photos`) y crear sus recortes transparentes en `src/assets/images/cutouts/` (las tarjetas del sitio usan `getCutout`, por eso las fotos existentes tienen su versión `.png` sin fondo). **Si me entregas los JPG generados, yo hago ese paso.**

---

## Tabla rápida de archivos

| Archivo | Producto | ID | Categoría |
| --- | --- | --- | --- |
| `producto_6.jpg` | Espresso | `espresso` | Espresso & Coffee |
| `producto_7.jpg` | Americano | `americano` | Espresso & Coffee |
| `producto_8.jpg` | Cappuccino | `cappuccino` | Espresso & Coffee |
| `producto_9.jpg` | Latte | `latte` | Espresso & Coffee |
| `producto_10.jpg` | Mocha Latte | `mocha-latte` | Espresso & Coffee |
| `producto_11.jpg` | Iced Americano | `iced-americano` | Iced Coffee |
| `producto_12.jpg` | Iced Latte | `iced-latte` | Iced Coffee |
| `producto_13.jpg` | Iced Caramel Latte | `iced-caramel-latte` | Iced Coffee |
| `producto_14.jpg` | Cold Brew | `cold-brew` | Iced Coffee |
| `producto_15.jpg` | Mocha Frappé | `mocha-frappe` | Frappés & Specials |
| `producto_16.jpg` | Caramel Cream | `caramel-cream` | Frappés & Specials |
| `producto_17.jpg` | Matcha Latte | `matcha-latte` | Frappés & Specials |
| `producto_18.jpg` | Chocolate caliente | `chocolate-caliente` | Non-Coffee |
| `producto_19.jpg` | Chocolate frío | `chocolate-frio` | Non-Coffee |
| `producto_20.jpg` | Chai Latte | `chai-latte` | Non-Coffee |
| `producto_21.jpg` | Matcha frío | `matcha-frio` | Non-Coffee |
| `producto_22.jpg` | Té de temporada | `te-de-temporada` | Non-Coffee |
| `producto_23.jpg` | Croissant | `croissant` | Bakery & Snacks |
| `producto_24.jpg` | Brownie | `brownie` | Bakery & Snacks |
| `producto_25.jpg` | Galleta de chocolate | `galleta-de-chocolate` | Bakery & Snacks |
| `producto_26.jpg` | Panqué de vainilla | `panque-de-vainilla` | Bakery & Snacks |
| `producto_27.jpg` | Sandwich clásico | `sandwich-clasico` | Bakery & Snacks |

---

## Espresso & Coffee

### 01 · Espresso — `producto_6.jpg`

- **ID:** `espresso` · **Precio:** $35 MXN
- **Descripción del menú:** Café concentrado de sabor intenso y aroma profundo.
- **Notas visuales:** vaso transparente pequeño (8 oz), espresso solo con crema densa color avellana, sin leche.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single small clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled three-quarters with a single shot of espresso: deep dark-brown coffee topped with a thick, glossy golden-brown hazelnut crema with fine tiger-flecked bubbles, no milk, intense and concentrated look, delicate wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 02 · Americano — `producto_7.jpg`

- **ID:** `americano` · **Precio:** $40 MXN
- **Descripción del menú:** Espresso acompañado de agua caliente.
- **Notas visuales:** café negro caliente, cuerpo oscuro translúcido, fina capa dorada, sin leche.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with hot black americano coffee: deep translucent dark-brown to black body with a thin golden crema ring floating on top, no milk, clean smooth surface, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 03 · Cappuccino — `producto_8.jpg`

- **ID:** `cappuccino` · **Precio:** $55 MXN
- **Descripción del menú:** Espresso con leche vaporizada y una capa cremosa de espuma.
- **Notas visuales:** espuma blanca densa y aterciopelada que casi llega a la tapa, sin decoraciones adicionales.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot cappuccino: dark espresso base under a thick, dense, pillowy dome of velvety white milk foam that reaches just below the lid, classic cappuccino with fine microfoam texture and creamy ivory tones, no cocoa, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 04 · Latte — `producto_9.jpg`

- **ID:** `latte` · **Precio:** $60 MXN
- **Descripción del menú:** Espresso con leche cremosa y textura suave.
- **Notas visuales:** superficie cremosa beige con latido de leche (latte art) sencillo en blanco, sin sabores añadidos.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot latte: espresso blended with creamy steamed milk, a smooth glossy surface with a thin tan crema rim and a simple white rosetta latte-art pattern in the microfoam, warm beige and caramel tones, soft creamy texture, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 05 · Mocha Latte — `producto_10.jpg`

- **ID:** `mocha-latte` · **Precio:** $65 MXN
- **Descripción del menú:** Espresso, chocolate y leche vaporizada.
- **Notas visuales:** tonos chocolate, superficie cremosa mármoleada con remolino de chocolate y leve espolvoreo de cacao.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot mocha latte: espresso, chocolate and steamed milk, a glossy light-brown mocha surface with a chocolate-brown marbled swirl across the microfoam, creamy cocoa-colored foam and a delicate dusting of cocoa powder around the rim, rich chocolate tones, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

---

## Iced Coffee

### 06 · Iced Americano — `producto_11.jpg`

- **ID:** `iced-americano` · **Precio:** $48 MXN
- **Descripción del menú:** Espresso servido con hielo y agua fría.
- **Notas visuales:** café oscuro frío, muchos hielos visibles, sin leche, gotas de condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with an iced americano: deep amber-brown iced black coffee with plenty of clear, glistening ice cubes floating at the top, a thin golden foam ring, no milk, crisp and refreshing. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 07 · Iced Latte — `producto_12.jpg`

- **ID:** `iced-latte` · **Precio:** $60 MXN
- **Descripción del menú:** Espresso con leche fría y hielo.
- **Notas visuales:** mármoleado cremoso de leche fría y espresso, hielos, sin sabores añadidos, condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with an iced latte: cold milk and espresso marbled together in creamy beige and light tan swirls, white milk at the bottom blending into tan coffee on top, large clear ice cubes suspended inside, a thin light foam cap, no flavored syrup. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 08 · Iced Caramel Latte — `producto_13.jpg`

- **ID:** `iced-caramel-latte` · **Precio:** $70 MXN
- **Descripción del menú:** Café frío con leche y caramelo.
- **Notas visuales:** café frío cremoso con listones de caramelo ámbar dentro del vaso y lluvia de caramelo encima, hielos, condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with an iced caramel latte: creamy tan iced coffee with glossy amber caramel syrup ribbons streaking the inside walls of the cup, clear ice cubes, a delicate caramel drizzle over the light foam on top, rich golden-brown tones. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 09 · Cold Brew — `producto_14.jpg`

- **ID:** `cold-brew` · **Precio:** $65 MXN
- **Descripción del menú:** Café infusionado en frío durante varias horas.
- **Notas visuales:** café extra oscuro y limpio, caoba profundo, hielos grandes, sin leche, sin espuma cremosa, condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with cold brew coffee: deep, clean mahogany-dark coffee with a smooth, almost still surface, large clear ice cubes floating at the top, a subtle amber glow where light passes through the edges, only a tiny foam ring, no milk, no cream. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

---

## Frappés & Specials

### 10 · Mocha Frappé — `producto_15.jpg`

- **ID:** `mocha-frappe` · **Precio:** $78 MXN
- **Descripción del menú:** Frappé de café y chocolate.
- **Notas visuales:** frappé espeso color chocolate, remolinos de jarabe de chocolate, tapa de domo con crema batida, lluvia de chocolate y cacao espolvoreado (mismo estilo que `producto_4.jpg`).

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a clear dome lid, centered in frame and filled with a mocha frappé: a thick, creamy blended frozen drink in rich chocolate-brown with glossy dark chocolate syrup swirls visible inside the cup. A tall, neat piped swirl of white whipped cream rises from the dome lid, finished with a zigzag of dark chocolate syrup and a light dusting of cocoa powder. Heavy condensation beads on the cold cup exterior. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and whipped cream, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 11 · Caramel Cream — `producto_16.jpg`

- **ID:** `caramel-cream` · **Precio:** $75 MXN
- **Descripción del menú:** Bebida fría con sabor a caramelo y crema.
- **Notas visuales:** bebida fría y cremosa con hielos, capas suaves de crema marfil y caramelo dorado, listón de caramelo dentro y lluvia de caramelo encima, sin café (o solo notas de caramelo).

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a caramel cream iced drink: a chilled, creamy ivory-and-golden-caramel beverage with soft swirled layers of cream and caramel, clear ice cubes, glossy amber caramel sauce ribbons along the inside of the cup, a silky cream cap finished with a delicate caramel drizzle, no coffee beans or coffee grounds. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 12 · Matcha Latte — `producto_17.jpg`

- **ID:** `matcha-latte` · **Precio:** $72 MXN
- **Descripción del menú:** Té matcha preparado con leche.
- **Notas visuales:** matcha caliente verde esmeralda vibrante con leche vaporizada, superficie brillante con latte art blanco, sin café.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot matcha latte: vibrant emerald-green matcha blended with steamed milk, a smooth glossy surface with a velvety white milk-foam layer and a delicate white latte-art leaf pattern, a light dusting of fine green matcha powder near the rim, luminous green and ivory tones, no coffee, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

---

## Non-Coffee

### 13 · Chocolate caliente — `producto_18.jpg`

- **ID:** `chocolate-caliente` · **Precio:** $55 MXN
- **Descripción del menú:** Chocolate cremoso preparado al momento.
- **Notas visuales:** chocolate caliente espeso color chocolate con leche, superficie sedosa con remolino de crema y cacao espolvoreado, sin café.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with thick hot chocolate: glossy milk-chocolate brown, topped with a silky white cream swirl and a light dusting of cocoa powder, rich creamy texture, no coffee, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 14 · Chocolate frío — `producto_19.jpg`

- **ID:** `chocolate-frio` · **Precio:** $60 MXN
- **Descripción del menú:** Bebida de chocolate servida con hielo.
- **Notas visuales:** chocolate frío color cacao oscuro con hielos, brillo sedoso, remolinos de jarabe de chocolate, sin café, condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with an iced chocolate drink: rich dark cocoa-brown chocolate milk with clear ice cubes floating at the top, a glossy smooth surface, delicate swirls of dark chocolate syrup inside the cup, a light creamy foam layer on top, no coffee. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 15 · Chai Latte — `producto_20.jpg`

- **ID:** `chai-latte` · **Precio:** $65 MXN
- **Descripción del menú:** Mezcla especiada de chai con leche.
- **Notas visuales:** color canela/beige cálido, espuma cremosa con levísimo espolvoreo de canela molida, vapor suave, sin café.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot chai latte: creamy warm tan and caramel-colored spiced tea blended with steamed milk, a velvety foam top lightly dusted with ground cinnamon and warm spices, soft ivory swirls, no coffee, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 16 · Matcha frío — `producto_21.jpg`

- **ID:** `matcha-frio` · **Precio:** $72 MXN
- **Descripción del menú:** Matcha preparado con leche y hielo.
- **Notas visuales:** matcha frío verde esmeralda vibrante en capas sobre leche fría con hielos, mármoleado natural, sin café, condensación.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with an iced matcha latte: vivid emerald-green matcha layered over cold white milk and clear ice cubes, bright green tea on top cascading into creamy ivory milk below with natural marbling, no coffee. Heavy condensation droplets cover the outside of the cold cup, with realistic water beads and soft highlights. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic and ice, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 17 · Té de temporada — `producto_22.jpg`

- **ID:** `te-de-temporada` · **Precio:** $45 MXN
- **Descripción del menú:** Infusión caliente de sabores seleccionados.
- **Notas visuales:** infusión caliente translúcida color ámbar-rojizo, sin leche; una rodaja fina de naranja y una ramita de canela dentro del vaso para sugerir sabores de temporada, vapor ligero.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial product photograph for a specialty coffee shop menu. A single clear disposable PET takeaway cup with a transparent flat lid, centered in frame and filled with a hot seasonal tea infusion: translucent amber-to-ruby herbal and fruit tea with beautiful warm color gradients, no milk, a thin orange slice and a cinnamon stick visible inside the cup suggesting seasonal fruit and spice notes, gentle wisps of steam. The clear cup is printed on the front center with the YOUNG COFFEE logo from the attached reference image (Logotipo.png): stylized "YC" coffee-cup symbol with orange-to-yellow steam, dark brown "YOUNG COFFEE" wordmark and a small orange underline; logo flat, sharp, undistorted, with its original proportions and colors, following the slight curvature of the cup and occupying about half the cup's width. Seamless pure white studio background (#FFFFFF), product perfectly centered and fully visible with generous empty margin, isolated, no props, no hands, no people, no straw, no extra text or labels. Soft diffused studio lighting from the upper left, crisp specular highlights on the plastic, subtle realistic contact shadow under the base. Commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

---

## Bakery & Snacks

> En estos productos el logo no va sobre el alimento: va impreso en **papel encerado/bolsa de papel kraft** de la marca junto al producto. Todos los prompts piden fondo blanco puro y el logo tomado de `Logotipo.png`.

### 18 · Croissant — `producto_23.jpg`

- **ID:** `croissant` · **Precio:** $45 MXN
- **Descripción del menú:** Pan de mantequilla de textura hojaldrada.
- **Notas visuales:** croissant de mantequilla grande, dorado y crujiente, capas hojaldradas visibles y migas; sobre papel encerado crema con el logo y bolsita kraft.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial food photograph for a specialty coffee shop menu. A single fresh butter croissant, large and golden-brown, with crisp flaky layered pastry, visible honeycomb air pockets at the torn edge, delicate flakes and a glossy egg-wash sheen. The croissant rests on a sheet of cream-colored branded parchment paper printed with the YOUNG COFFEE logo from the attached reference image (Logotipo.png); beside it stands a small brown kraft paper bag bearing the same logo, sharp, flat, fully visible, with original proportions and colors and no other text. Seamless pure white studio background (#FFFFFF), product centered with generous empty margin, isolated, no hands, no people, no extra props, no extra text or labels. Soft diffused studio lighting from the upper left, soft natural contact shadow, appetizing textures, commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 19 · Brownie — `producto_24.jpg`

- **ID:** `brownie` · **Precio:** $42 MXN
- **Descripción del menú:** Brownie de chocolate con interior suave.
- **Notas visuales:** cuadrado grueso de brownie con costra superior brillante y craquelada, interior húmedo y fundente, trozos de chocolate; sobre papel encerado crema con el logo y bolsita kraft.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial food photograph for a specialty coffee shop menu. A single thick square chocolate brownie, deep cocoa-brown with a shiny crackly top crust and a moist, dense, fudgy interior visible on the cut side, with a few glossy melted dark chocolate chunks. The brownie rests on a sheet of cream-colored branded parchment paper printed with the YOUNG COFFEE logo from the attached reference image (Logotipo.png); beside it stands a small brown kraft paper bag bearing the same logo, sharp, flat, fully visible, with original proportions and colors and no other text. Seamless pure white studio background (#FFFFFF), product centered with generous empty margin, isolated, no hands, no people, no extra props, no extra text or labels. Soft diffused studio lighting from the upper left, soft natural contact shadow, appetizing textures, commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 20 · Galleta de chocolate — `producto_25.jpg`

- **ID:** `galleta-de-chocolate` · **Precio:** $35 MXN
- **Descripción del menú:** Galleta artesanal con trozos de chocolate.
- **Notas visuales:** galleta artesanal gruesa, bordes dorados, centro suave, trozos grandes de chocolate oscuro; sobre papel encerado crema con el logo y bolsita kraft.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial food photograph for a specialty coffee shop menu. A single thick artisan chocolate chunk cookie, golden-brown with crisp slightly crumbly edges, a soft chewy center and large glossy dark chocolate chunks, some slightly melted. The cookie rests on a sheet of cream-colored branded parchment paper printed with the YOUNG COFFEE logo from the attached reference image (Logotipo.png); beside it stands a small brown kraft paper bag bearing the same logo, sharp, flat, fully visible, with original proportions and colors and no other text. Seamless pure white studio background (#FFFFFF), product centered with generous empty margin, isolated, no hands, no people, no extra props, no extra text or labels. Soft diffused studio lighting from the upper left, soft natural contact shadow, appetizing textures, commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 21 · Panqué de vainilla — `producto_26.jpg`

- **ID:** `panque-de-vainilla` · **Precio:** $38 MXN
- **Descripción del menú:** Rebanada de panqué suave y esponjoso.
- **Notas visuales:** rebanada gruesa de panqué de vainilla, miga dorada clara, esponjosa y húmeda, con puntitos de vainilla; sobre papel encerado crema con el logo y bolsita kraft.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial food photograph for a specialty coffee shop menu. A single thick slice of vanilla loaf cake (panqué), pale golden buttery crumb that looks moist, soft and fluffy, fine vanilla-bean specks in the crumb and lightly caramelized edges. The slice rests on a sheet of cream-colored branded parchment paper printed with the YOUNG COFFEE logo from the attached reference image (Logotipo.png); beside it stands a small brown kraft paper bag bearing the same logo, sharp, flat, fully visible, with original proportions and colors and no other text. Seamless pure white studio background (#FFFFFF), product centered with generous empty margin, isolated, no hands, no people, no extra props, no extra text or labels. Soft diffused studio lighting from the upper left, soft natural contact shadow, appetizing textures, commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.

### 22 · Sandwich clásico — `producto_27.jpg`

- **ID:** `sandwich-clasico` · **Precio:** $75 MXN
- **Descripción del menú:** Pan artesanal con jamón, queso y vegetales.
- **Notas visuales:** sándwich en pan artesanal rústico cortado en diagonal, relleno de jamón, queso y vegetales frescos (lechuga, jitomate) visible en el corte; sobre papel encerado crema con el logo y bolsita kraft.

**Prompt (copiar y pegar, adjuntando `Logotipo.png`):**

> Hyperrealistic commercial food photograph for a specialty coffee shop menu. A classic artisan sandwich made with crusty rustic artisan bread, golden-brown crust, cut diagonally and stacked to show an appetizing cross-section filled with layers of ham, creamy cheese, crisp fresh lettuce and ripe tomato slices. The sandwich rests on a sheet of cream-colored branded parchment paper printed with the YOUNG COFFEE logo from the attached reference image (Logotipo.png); beside it stands a small brown kraft paper bag bearing the same logo, sharp, flat, fully visible, with original proportions and colors and no other text. Seamless pure white studio background (#FFFFFF), product centered with generous empty margin, isolated, no hands, no people, no extra props, no extra text or labels. Soft diffused studio lighting from the upper left, soft natural contact shadow, appetizing textures, commercial food photography, hyperrealistic, high detail, 85mm lens, f/8, 3:2 landscape, 1920×1280.
