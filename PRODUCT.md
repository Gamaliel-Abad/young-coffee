# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adolescentes, universitarios y jóvenes profesionistas de 16 a 30 años en Copilco, Coyoacán y la zona de Ciudad Universitaria (UNAM). Buscan un lugar accesible para tomar buen café, estudiar, trabajar, conversar o recoger una bebida para llevar. También visitan el sitio para consultar el menú, precios, horarios y cómo llegar o pedir por WhatsApp.

## Product Purpose

Sitio web de YOUNG COFFEE, cafetería independiente de especialidad y bebidas artesanales en Copilco, Ciudad de México. Debe comunicar la identidad de la marca, mostrar el menú y precios reales, facilitar la visita al establecimiento y preparar el pedido por WhatsApp. El éxito en diseño es que un visitante entienda qué es YOUNG COFFEE, vea el menú y tenga una acción clara (ver menú, pedir por WhatsApp o llegar) en segundos, con una experiencia que se sienta juvenil, cálida y editorial, no genérica.

## Positioning

No solo vende café: ofrece un espacio para que las ideas sucedan. Combina bebidas preparadas al momento, recetas propias y precios accesibles con un ambiente cómodo y creativo cerca de Ciudad Universitaria.

## Operating Context

El sitio tiene dos superficies: Inicio (`/`) y Menú (`/menu`). El menú se organiza en 5 categorías (Espresso & Coffee, Iced Coffee, Frappés & Specials, Non-Coffee, Bakery & Snacks) con 26 productos, 6 opciones globales de personalización y 5 promociones. Las modalidades de atención incluyen consumo en establecimiento, pedidos para llevar, WhatsApp y teléfono; no hay delivery propio, plataformas de entrega ni reservaciones. El horario varía por día. Todo el contenido es ficticio de prototipo y debe validarse antes de publicar.

## Capabilities and Constraints

- Stack: Astro 7 estático, sin React ni integraciones externas; TypeScript estricto.
- Fase 1 entregó la estructura semántica y datos centralizados en `src/data/`.
- El carrito de WhatsApp (agregar, cantidades, eliminar, subtotal, mensaje) aún no tiene lógica; la interfaz no debe simular un pedido funcional.
- No se inventan productos, precios, promociones ni imágenes.
- Se conservan los archivos originales de la raíz sin modificar.
- Esta ronda de diseño debe entregar 3 opciones visuales navegables (Inicio + Menú completo) en rutas de propuesta, construidas en código verificado con Playwright, para elegir una antes de tocar las páginas reales.
- Los 26 productos tienen fotografía y recorte para el sitio: 4 originales del proyecto y 22 imágenes ficticias generadas con IA a partir de `Prompts_fotografias_productos.md` (mockups de prototipo, a sustituir por fotografía real antes de publicar).

## Brand Commitments

- Nombre: YOUNG COFFEE. Eslogan: "Café, creatividad y conexión." Mensaje principal: "Un buen café puede ser el comienzo de una gran idea."
- Personalidad: moderna, fresca, juvenil, creativa, alternativa, cercana. Tono directo, espontáneo, sin forzar jerga juvenil.
- Estilo visual fijado en `Direccion_diseno.md`: minimalista, urbano, cálido y editorial.
- Paleta oficial: Café oscuro `#45200F`, Naranja intenso `#FF6500`, Amarillo dorado `#FFB51B`, Crema `#FFF3DF`.
- Tipografía: voz de exhibición experimental/expresiva para títulos + sans serif contemporánea y legible para lectura.
- Fotografía comercial hiperrealista, producto protagonista, iluminación expresiva; el producto debe conservar protagonismo.
- Lenguaje gráfico: composiciones asimétricas, bloques de color, formas geométricas y orgánicas, texturas sutiles, líneas editoriales, espacio negativo generoso; evitar recursos genéricos y saturación.
- Logotipo: no alterar proporciones, colores ni composición. Único archivo: `Logotipo.png`.

## Evidence on Hand

- `Contexto_negocio.md`: identidad, historia, menú completo con precios, personalización, promociones, horarios, servicios, opiniones simuladas, FAQ y SEO.
- `Direccion_diseno.md`: identidad visual y conceptual de marca.
- `Logotipo.png`: lockup horizontal sobre fondo crema.
- `hub_escritorio_1..3.jpg` / `hub_movil_1..3.jpg`: fondos fotográficos de producto con espacio negativo para texto.
- `producto_2..5.jpg`: fotografías de Caramel Latte, Iced Vanilla Latte, Coffee Frappé y Chocolate Cream (mapeo de las dos últimas por confirmar).
- Ausencias que no deben fabricarse: fotografías reales del establecimiento (solo existe `nueva_imagen.jpg` para la historia), fotografías reales de los productos (las 22 generadas con IA son mockups ficticios, no fotos reales), variantes del logotipo, mapa incrustado, coordenadas, `producto_1.jpg`. `Menu.png` no es utilizable.

## Product Principles

1. El producto y la bebida son protagonistas; la interfaz acompaña.
2. La identidad se comunica con claridad: café, creatividad y conexión, sin clichés de cafetería genérica.
3. La acción importa: menú, WhatsApp y cómo llegar siempre a un toque de distancia.
4. Los datos son verdad de producto: nada de precios, productos o promesas inventadas.
5. La energía juvenil se expresa con oficio editorial y urbano, no con ruido decorativo.

## Accessibility & Inclusion

Contraste legible (texto normal ≥ 4.5:1, texto grande ≥ 3:1), navegación por teclado con foco visible, HTML semántico y jerarquía de encabezados coherente, texto alternativo en imágenes, movimiento reducido respetando `prefers-reduced-motion`, controles con etiquetas accesibles y áreas táctiles cómodas en móvil.
