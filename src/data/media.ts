import type { ImageMetadata } from 'astro';

import logotipo from '../assets/images/Logotipo.png';

import hubEscritorio1 from '../assets/images/hub_escritorio_1.jpg';
import hubEscritorio2 from '../assets/images/hub_escritorio_2.jpg';
import hubEscritorio3 from '../assets/images/hub_escritorio_3.jpg';
import hubMovil1 from '../assets/images/hub_movil_1.jpg';
import hubMovil2 from '../assets/images/hub_movil_2.jpg';
import hubMovil3 from '../assets/images/hub_movil_3.jpg';

import producto2 from '../assets/images/producto_2.jpg';
import producto3 from '../assets/images/producto_3.jpg';
import producto4 from '../assets/images/producto_4.jpg';
import producto5 from '../assets/images/producto_5.jpg';
import producto6 from '../assets/images/producto_6.jpg';
import producto7 from '../assets/images/producto_7.jpg';
import producto8 from '../assets/images/producto_8.jpg';
import producto9 from '../assets/images/producto_9.jpg';
import producto10 from '../assets/images/producto_10.jpg';
import producto11 from '../assets/images/producto_11.jpg';
import producto12 from '../assets/images/producto_12.jpg';
import producto13 from '../assets/images/producto_13.jpg';
import producto14 from '../assets/images/producto_14.jpg';
import producto15 from '../assets/images/producto_15.jpg';
import producto16 from '../assets/images/producto_16.jpg';
import producto17 from '../assets/images/producto_17.jpg';
import producto18 from '../assets/images/producto_18.jpg';
import producto19 from '../assets/images/producto_19.jpg';
import producto20 from '../assets/images/producto_20.jpg';
import producto21 from '../assets/images/producto_21.jpg';
import producto22 from '../assets/images/producto_22.jpg';
import producto23 from '../assets/images/producto_23.jpg';
import producto24 from '../assets/images/producto_24.jpg';
import producto25 from '../assets/images/producto_25.jpg';
import producto26 from '../assets/images/producto_26.jpg';
import producto27 from '../assets/images/producto_27.jpg';

import nuevaImagen from '../assets/images/nueva_imagen.jpg';

import cutoutCaramel from '../assets/images/cutouts/producto_2.png';
import cutoutIced from '../assets/images/cutouts/producto_3.png';
import cutoutFrappe from '../assets/images/cutouts/producto_4.png';
import cutoutCream from '../assets/images/cutouts/producto_5.png';
import cutoutEspresso from '../assets/images/cutouts/producto_6.png';
import cutoutAmericano from '../assets/images/cutouts/producto_7.png';
import cutoutCappuccino from '../assets/images/cutouts/producto_8.png';
import cutoutLatte from '../assets/images/cutouts/producto_9.png';
import cutoutMochaLatte from '../assets/images/cutouts/producto_10.png';
import cutoutIcedAmericano from '../assets/images/cutouts/producto_11.png';
import cutoutIcedLatte from '../assets/images/cutouts/producto_12.png';
import cutoutIcedCaramelLatte from '../assets/images/cutouts/producto_13.png';
import cutoutColdBrew from '../assets/images/cutouts/producto_14.png';
import cutoutMochaFrappe from '../assets/images/cutouts/producto_15.png';
import cutoutCaramelCream from '../assets/images/cutouts/producto_16.png';
import cutoutMatchaLatte from '../assets/images/cutouts/producto_17.png';
import cutoutChocolateCaliente from '../assets/images/cutouts/producto_18.png';
import cutoutChocolateFrio from '../assets/images/cutouts/producto_19.png';
import cutoutChaiLatte from '../assets/images/cutouts/producto_20.png';
import cutoutMatchaFrio from '../assets/images/cutouts/producto_21.png';
import cutoutTeDeTemporada from '../assets/images/cutouts/producto_22.png';
import cutoutCroissant from '../assets/images/cutouts/producto_23.png';
import cutoutBrownie from '../assets/images/cutouts/producto_24.png';
import cutoutGalleta from '../assets/images/cutouts/producto_25.png';
import cutoutPanque from '../assets/images/cutouts/producto_26.png';
import cutoutSandwich from '../assets/images/cutouts/producto_27.png';

/**
 * Recortes de plato para teléfono (340×340, fondo transparente): aíslan solo el
 * producto de panadería, sin la bolsa de papel que acompaña al recorte general.
 * Se usan únicamente en el plato circular del catálogo móvil (≤ 767.98 px);
 * en escritorio se conserva el recorte general con bolsa.
 */
import plateCroissant from '../assets/images/plates/producto_23.webp';
import plateBrownie from '../assets/images/plates/producto_24.webp';
import plateGalleta from '../assets/images/plates/producto_25.webp';
import platePanque from '../assets/images/plates/producto_26.webp';
import plateSandwich from '../assets/images/plates/producto_27.webp';

/**
 * Inventario y mapeo de los recursos gráficos disponibles.
 *
 * Los archivos originales permanecen intactos en la raíz del proyecto.
 * Las copias en src/assets/images/ conservan el mismo nombre y se usan
 * para que Astro las procese y optimice.
 *
 * No se incluyó Menu.png: es una miniatura genérica de 140×140 px
 * (menú ilustrado, ilegible, sin relación con el menú real de YOUNG COFFEE).
 */

/** Punto de corte para elegir la variante de escritorio de los fondos. */
export const DESKTOP_MEDIA = '(min-width: 48rem)';

export interface BrandLogo {
  src: ImageMetadata;
  alt: string;
  sourceFile: string;
}

/**
 * Único logotipo disponible: lockup horizontal (símbolo + "YOUNG COFFEE")
 * sobre fondo crema. No hay variantes oficiales en los recursos.
 */
export const logo: BrandLogo = {
  src: logotipo,
  alt: 'YOUNG COFFEE',
  sourceFile: 'Logotipo.png',
};

export interface ResponsiveBackground {
  desktop: ImageMetadata;
  mobile: ImageMetadata;
  alt: string;
  sourceFiles: { desktop: string; mobile: string };
}

/**
 * Fondos de sección (pares escritorio / móvil).
 * Asignación propuesta, sujeta a confirmación:
 * - hub 1 → Hero (Caramel Latte).
 * - hub 2 → Promociones (Iced Vanilla Latte).
 * - hub 3 → CTA final (frappé cremoso de chocolate).
 */
export const backgrounds = {
  hero: {
    desktop: hubEscritorio1,
    mobile: hubMovil1,
    alt: 'Caramel Latte de YOUNG COFFEE en vaso transparente con espuma y caramelo, sobre un fondo café cálido.',
    sourceFiles: { desktop: 'hub_escritorio_1.jpg', mobile: 'hub_movil_1.jpg' },
  },
  promociones: {
    desktop: hubEscritorio2,
    mobile: hubMovil2,
    alt: 'Iced Vanilla Latte de YOUNG COFFEE en vaso transparente con hielo, sobre un fondo amarillo con formas geométricas.',
    sourceFiles: { desktop: 'hub_escritorio_2.jpg', mobile: 'hub_movil_2.jpg' },
  },
  cta: {
    desktop: hubEscritorio3,
    mobile: hubMovil3,
    alt: 'Frappé cremoso de YOUNG COFFEE con crema batida y jarabe de chocolate, sobre un fondo café oscuro.',
    sourceFiles: { desktop: 'hub_escritorio_3.jpg', mobile: 'hub_movil_3.jpg' },
  },
} satisfies Record<string, ResponsiveBackground>;

export interface ProductPhoto {
  src: ImageMetadata;
  alt: string;
  sourceFile: string;
}

/**
 * Fotografías individuales de producto (26 de 26 productos).
 *
 * Mapeo por archivo (el nombre coincide con el número de `producto_N.jpg`):
 * - producto_2.jpg  → Caramel Latte            · producto_15.jpg → Mocha Frappé
 * - producto_3.jpg  → Iced Vanilla Latte       · producto_16.jpg → Caramel Cream
 * - producto_4.jpg  → Coffee Frappé [POR CONFIRMAR] · producto_17.jpg → Matcha Latte
 * - producto_5.jpg  → Chocolate Cream [POR CONFIRMAR] · producto_18.jpg → Chocolate caliente
 * - producto_6.jpg  → Espresso                 · producto_19.jpg → Chocolate frío
 * - producto_7.jpg  → Americano                · producto_20.jpg → Chai Latte
 * - producto_8.jpg  → Cappuccino               · producto_21.jpg → Matcha frío
 * - producto_9.jpg  → Latte                    · producto_22.jpg → Té de temporada
 * - producto_10.jpg → Mocha Latte              · producto_23.jpg → Croissant
 * - producto_11.jpg → Iced Americano           · producto_24.jpg → Brownie
 * - producto_12.jpg → Iced Latte               · producto_25.jpg → Galleta de chocolate
 * - producto_13.jpg → Iced Caramel Latte       · producto_26.jpg → Panqué de vainilla
 * - producto_14.jpg → Cold Brew                · producto_27.jpg → Sandwich clásico
 *
 * Las 4 primeras (producto_2..5.jpg) son los recursos originales del proyecto;
 * su correspondencia para producto_4 y producto_5 se infirió por apariencia y
 * orden, y sigue pendiente de confirmación del negocio.
 * Las 22 restantes (producto_6..27.jpg) son imágenes ficticias generadas con IA
 * a partir de `Prompts_fotografias_productos.md` para completar el menú;
 * validar/sustituir por fotografía real antes de publicar.
 */
const photos: Record<string, ProductPhoto> = {
  espresso: {
    src: producto6,
    alt: 'Espresso de YOUNG COFFEE en vaso transparente pequeño con tapa, café oscuro con crema dorada densa y el logotipo de la marca.',
    sourceFile: 'producto_6.jpg',
  },
  americano: {
    src: producto7,
    alt: 'Americano caliente de YOUNG COFFEE en vaso transparente con tapa, café negro con una fina capa dorada y vapor.',
    sourceFile: 'producto_7.jpg',
  },
  cappuccino: {
    src: producto8,
    alt: 'Cappuccino de YOUNG COFFEE en vaso transparente con tapa, espresso coronado por una espuma blanca densa y cremosa.',
    sourceFile: 'producto_8.jpg',
  },
  latte: {
    src: producto9,
    alt: 'Latte caliente de YOUNG COFFEE en vaso transparente con tapa, leche cremosa con arte latte en la superficie.',
    sourceFile: 'producto_9.jpg',
  },
  'mocha-latte': {
    src: producto10,
    alt: 'Mocha Latte de YOUNG COFFEE en vaso transparente con tapa, espresso con chocolate y leche vaporizada con un remolino de cacao.',
    sourceFile: 'producto_10.jpg',
  },
  'caramel-latte': {
    src: producto2,
    alt: 'Caramel Latte de YOUNG COFFEE en vaso transparente con tapa, espuma y caramelo.',
    sourceFile: 'producto_2.jpg',
  },
  'iced-americano': {
    src: producto11,
    alt: 'Iced Americano de YOUNG COFFEE en vaso transparente con tapa, café oscuro frío con hielos y gotas de condensación.',
    sourceFile: 'producto_11.jpg',
  },
  'iced-latte': {
    src: producto12,
    alt: 'Iced Latte de YOUNG COFFEE en vaso transparente con tapa, leche fría y espresso mármoleados con hielos y condensación.',
    sourceFile: 'producto_12.jpg',
  },
  'iced-vanilla-latte': {
    src: producto3,
    alt: 'Iced Vanilla Latte de YOUNG COFFEE en vaso transparente con hielo, café y leche fría.',
    sourceFile: 'producto_3.jpg',
  },
  'iced-caramel-latte': {
    src: producto13,
    alt: 'Iced Caramel Latte de YOUNG COFFEE en vaso transparente con tapa, café frío con leche, hielo, listones de caramelo y lluvia de caramelo.',
    sourceFile: 'producto_13.jpg',
  },
  'cold-brew': {
    src: producto14,
    alt: 'Cold Brew de YOUNG COFFEE en vaso transparente con tapa, café extra oscuro infusionado en frío con hielos y condensación.',
    sourceFile: 'producto_14.jpg',
  },
  'coffee-frappe': {
    src: producto4,
    alt: 'Frappé de YOUNG COFFEE en vaso transparente con crema batida, jarabe de chocolate y cacao espolvoreado.',
    sourceFile: 'producto_4.jpg',
  },
  'mocha-frappe': {
    src: producto15,
    alt: 'Mocha Frappé de YOUNG COFFEE en vaso con domo, frappé de café y chocolate con crema batida, jarabe de chocolate y cacao espolvoreado.',
    sourceFile: 'producto_15.jpg',
  },
  'chocolate-cream': {
    src: producto5,
    alt: 'Bebida cremosa de YOUNG COFFEE en vaso transparente con espuma, arte latte y cacao espolvoreado.',
    sourceFile: 'producto_5.jpg',
  },
  'caramel-cream': {
    src: producto16,
    alt: 'Caramel Cream de YOUNG COFFEE en vaso transparente con tapa, bebida fría cremosa con hielo, listones de caramelo y lluvia de caramelo.',
    sourceFile: 'producto_16.jpg',
  },
  'matcha-latte': {
    src: producto17,
    alt: 'Matcha Latte caliente de YOUNG COFFEE en vaso transparente con tapa, té matcha verde con leche vaporizada y arte latte blanco.',
    sourceFile: 'producto_17.jpg',
  },
  'chocolate-caliente': {
    src: producto18,
    alt: 'Chocolate caliente de YOUNG COFFEE en vaso transparente con tapa, chocolate cremoso con espuma y cacao espolvoreado.',
    sourceFile: 'producto_18.jpg',
  },
  'chocolate-frio': {
    src: producto19,
    alt: 'Chocolate frío de YOUNG COFFEE en vaso transparente con tapa, bebida de chocolate con hielo, remolinos de cacao y condensación.',
    sourceFile: 'producto_19.jpg',
  },
  'chai-latte': {
    src: producto20,
    alt: 'Chai Latte de YOUNG COFFEE en vaso transparente con tapa, mezcla especiada con leche y espuma espolvoreada con canela.',
    sourceFile: 'producto_20.jpg',
  },
  'matcha-frio': {
    src: producto21,
    alt: 'Matcha frío de YOUNG COFFEE en vaso transparente con tapa, té matcha verde en capas sobre leche fría con hielos y condensación.',
    sourceFile: 'producto_21.jpg',
  },
  'te-de-temporada': {
    src: producto22,
    alt: 'Té de temporada de YOUNG COFFEE en vaso transparente con tapa, infusión caliente color ámbar rojizo con una rodaja de naranja y una ramita de canela.',
    sourceFile: 'producto_22.jpg',
  },
  croissant: {
    src: producto23,
    alt: 'Croissant de mantequilla de YOUNG COFFEE, hojaldrado y dorado, junto a una bolsa de papel kraft con el logotipo de la marca.',
    sourceFile: 'producto_23.jpg',
  },
  brownie: {
    src: producto24,
    alt: 'Brownie de chocolate de YOUNG COFFEE, cuadrado, con costra brillante e interior húmedo, junto a una bolsa de papel kraft con el logotipo de la marca.',
    sourceFile: 'producto_24.jpg',
  },
  'galleta-de-chocolate': {
    src: producto25,
    alt: 'Galleta artesanal de chocolate de YOUNG COFFEE con trozos grandes de chocolate, junto a una bolsa de papel kraft con el logotipo de la marca.',
    sourceFile: 'producto_25.jpg',
  },
  'panque-de-vainilla': {
    src: producto26,
    alt: 'Rebanada de panqué de vainilla de YOUNG COFFEE, esponjosa y dorada, junto a una bolsa de papel kraft con el logotipo de la marca.',
    sourceFile: 'producto_26.jpg',
  },
  'sandwich-clasico': {
    src: producto27,
    alt: 'Sandwich clásico de YOUNG COFFEE en pan artesanal con jamón, queso y vegetales, junto a una bolsa de papel kraft con el logotipo de la marca.',
    sourceFile: 'producto_27.jpg',
  },
};

/** Devuelve la fotografía de un producto o `null` si no tiene una asignada. */
export function getProductPhoto(productId: string): ProductPhoto | null {
  return photos[productId] ?? null;
}

/**
 * Recortes transparentes derivados de las fotografías
 * (src/assets/images/cutouts/producto_2..27.png), usados por el diseño del sitio
 * para integrar el producto sobre fondos de color. Los originales no se alteran.
 * Mismo mapeo que `photos`.
 */
export interface ProductCutout {
  src: ImageMetadata;
  alt: string;
  /** Recorte alternativo (solo producto, sin bolsa) para el plato del catálogo móvil. */
  plate?: ImageMetadata;
}

const cutouts: Record<string, ProductCutout> = {
  espresso: { src: cutoutEspresso, alt: photos.espresso.alt },
  americano: { src: cutoutAmericano, alt: photos.americano.alt },
  cappuccino: { src: cutoutCappuccino, alt: photos.cappuccino.alt },
  latte: { src: cutoutLatte, alt: photos.latte.alt },
  'mocha-latte': { src: cutoutMochaLatte, alt: photos['mocha-latte'].alt },
  'caramel-latte': { src: cutoutCaramel, alt: photos['caramel-latte'].alt },
  'iced-americano': { src: cutoutIcedAmericano, alt: photos['iced-americano'].alt },
  'iced-latte': { src: cutoutIcedLatte, alt: photos['iced-latte'].alt },
  'iced-vanilla-latte': { src: cutoutIced, alt: photos['iced-vanilla-latte'].alt },
  'iced-caramel-latte': { src: cutoutIcedCaramelLatte, alt: photos['iced-caramel-latte'].alt },
  'cold-brew': { src: cutoutColdBrew, alt: photos['cold-brew'].alt },
  'coffee-frappe': { src: cutoutFrappe, alt: photos['coffee-frappe'].alt },
  'mocha-frappe': { src: cutoutMochaFrappe, alt: photos['mocha-frappe'].alt },
  'chocolate-cream': { src: cutoutCream, alt: photos['chocolate-cream'].alt },
  'caramel-cream': { src: cutoutCaramelCream, alt: photos['caramel-cream'].alt },
  'matcha-latte': { src: cutoutMatchaLatte, alt: photos['matcha-latte'].alt },
  'chocolate-caliente': { src: cutoutChocolateCaliente, alt: photos['chocolate-caliente'].alt },
  'chocolate-frio': { src: cutoutChocolateFrio, alt: photos['chocolate-frio'].alt },
  'chai-latte': { src: cutoutChaiLatte, alt: photos['chai-latte'].alt },
  'matcha-frio': { src: cutoutMatchaFrio, alt: photos['matcha-frio'].alt },
  'te-de-temporada': { src: cutoutTeDeTemporada, alt: photos['te-de-temporada'].alt },
  croissant: { src: cutoutCroissant, alt: photos.croissant.alt, plate: plateCroissant },
  brownie: { src: cutoutBrownie, alt: photos.brownie.alt, plate: plateBrownie },
  'galleta-de-chocolate': { src: cutoutGalleta, alt: photos['galleta-de-chocolate'].alt, plate: plateGalleta },
  'panque-de-vainilla': { src: cutoutPanque, alt: photos['panque-de-vainilla'].alt, plate: platePanque },
  'sandwich-clasico': { src: cutoutSandwich, alt: photos['sandwich-clasico'].alt, plate: plateSandwich },
};

/** Devuelve el recorte transparente de un producto o `null` si no existe. */
export function getCutout(productId: string): ProductCutout | null {
  return cutouts[productId] ?? null;
}

export interface StoryPhoto {
  src: ImageMetadata;
  alt: string;
  caption: string;
  sourceFile: string;
}

/**
 * Fotografía aportada por el cliente para el bloque "Nuestra historia".
 * Original en la raíz: `nueva_imagen.jpg` (copia sin alterar en src/assets/images/).
 */
export const storyPhoto: StoryPhoto = {
  src: nuevaImagen,
  alt: 'Dos baristas de YOUNG COFFEE sonríen mientras sirven leche en tazas sobre la barra de madera, junto a la máquina de espresso.',
  caption: 'La barra de YOUNG COFFEE, en Copilco.',
  sourceFile: 'nueva_imagen.jpg',
};
