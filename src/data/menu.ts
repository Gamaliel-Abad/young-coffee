import type { ProductPhoto } from './media';
import { getProductPhoto } from './media';

/**
 * Menú real de YOUNG COFFEE.
 * Fuente: Contexto_negocio.md §5 ("Productos y menú").
 *
 * Notas:
 * - Menu.png NO se usó como fuente: es una miniatura genérica de 140×140 px,
 *   ilegible y ajena a las categorías reales del negocio.
 * - Disponibilidad: todos los productos listados se marcan como disponibles.
 *   El documento no indica productos agotados ni fuera de temporada.
 * - Variantes: el menú no define variantes por producto. Las opciones de
 *   personalización son globales y viven en `personalizations`.
 * - Imágenes: los 26 productos tienen fotografía y recorte (ver src/data/media.ts).
 */

export const categories = [
  { id: 'espresso-coffee', name: 'Espresso & Coffee' },
  { id: 'iced-coffee', name: 'Iced Coffee' },
  { id: 'frappes-specials', name: 'Frappés & Specials' },
  { id: 'non-coffee', name: 'Non-Coffee' },
  { id: 'bakery-snacks', name: 'Bakery & Snacks' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export interface ProductVariant {
  id: string;
  name: string;
  /** Incremento de precio en MXN. 0 = sin costo adicional. */
  priceDelta: number;
}

export interface Product {
  /** Identificador único en formato slug. */
  id: string;
  name: string;
  categoryId: CategoryId;
  description: string;
  /** Precio base en pesos mexicanos (MXN). */
  price: number;
  /** Fotografía propia del producto; `null` si no existe una disponible. */
  image: ProductPhoto | null;
  available: boolean;
  variants: ProductVariant[];
  featured: boolean;
  /** Texto de marketing de "Productos destacados" (solo productos destacados). */
  featuredDescription?: string;
}

export const products: Product[] = [
  // ── Espresso & Coffee ──────────────────────────────────────────────
  {
    id: 'espresso',
    name: 'Espresso',
    categoryId: 'espresso-coffee',
    description: 'Café concentrado de sabor intenso y aroma profundo.',
    price: 35,
    image: getProductPhoto('espresso'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'americano',
    name: 'Americano',
    categoryId: 'espresso-coffee',
    description: 'Espresso acompañado de agua caliente.',
    price: 40,
    image: getProductPhoto('americano'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    categoryId: 'espresso-coffee',
    description: 'Espresso con leche vaporizada y una capa cremosa de espuma.',
    price: 55,
    image: getProductPhoto('cappuccino'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'latte',
    name: 'Latte',
    categoryId: 'espresso-coffee',
    description: 'Espresso con leche cremosa y textura suave.',
    price: 60,
    image: getProductPhoto('latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'mocha-latte',
    name: 'Mocha Latte',
    categoryId: 'espresso-coffee',
    description: 'Espresso, chocolate y leche vaporizada.',
    price: 65,
    image: getProductPhoto('mocha-latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    categoryId: 'espresso-coffee',
    description: 'Latte con notas dulces de caramelo.',
    price: 68,
    image: getProductPhoto('caramel-latte'),
    available: true,
    variants: [],
    featured: true,
    featuredDescription:
      'Nuestra combinación de espresso, leche cremosa y caramelo. Una opción dulce y equilibrada para cualquier momento.',
  },

  // ── Iced Coffee ────────────────────────────────────────────────────
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    categoryId: 'iced-coffee',
    description: 'Espresso servido con hielo y agua fría.',
    price: 48,
    image: getProductPhoto('caramel-latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    categoryId: 'iced-coffee',
    description: 'Espresso con leche fría y hielo.',
    price: 60,
    image: getProductPhoto('iced-latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'iced-vanilla-latte',
    name: 'Iced Vanilla Latte',
    categoryId: 'iced-coffee',
    description: 'Latte frío con un toque de vainilla.',
    price: 68,
    image: getProductPhoto('iced-vanilla-latte'),
    available: true,
    variants: [],
    featured: true,
    featuredDescription:
      'Café, leche fría y vainilla. Una bebida refrescante para acompañar tus días.',
  },
  {
    id: 'iced-caramel-latte',
    name: 'Iced Caramel Latte',
    categoryId: 'iced-coffee',
    description: 'Café frío con leche y caramelo.',
    price: 70,
    image: getProductPhoto('iced-vanilla-latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    categoryId: 'iced-coffee',
    description: 'Café infusionado en frío durante varias horas.',
    price: 65,
    image: getProductPhoto('cold-brew'),
    available: true,
    variants: [],
    featured: false,
  },

  // ── Frappés & Specials ─────────────────────────────────────────────
  {
    id: 'coffee-frappe',
    name: 'Coffee Frappé',
    categoryId: 'frappes-specials',
    description: 'Café mezclado con hielo hasta conseguir una textura cremosa.',
    price: 72,
    image: getProductPhoto('coffee-frappe'),
    available: true,
    variants: [],
    featured: true,
    featuredDescription:
      'La mezcla perfecta de café y hielo para quienes buscan algo frío y cremoso.',
  },
  {
    id: 'mocha-frappe',
    name: 'Mocha Frappé',
    categoryId: 'frappes-specials',
    description: 'Frappé de café y chocolate.',
    price: 78,
    image: getProductPhoto('coffee-frappe'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'chocolate-cream',
    name: 'Chocolate Cream',
    categoryId: 'frappes-specials',
    description: 'Bebida cremosa de chocolate con una textura suave.',
    price: 70,
    image: getProductPhoto('chocolate-cream'),
    available: true,
    variants: [],
    featured: true,
    featuredDescription:
      'Una bebida cremosa de chocolate para quienes prefieren algo diferente al café.',
  },
  {
    id: 'caramel-cream',
    name: 'Caramel Cream',
    categoryId: 'frappes-specials',
    description: 'Bebida fría con sabor a caramelo y crema.',
    price: 75,
    image: getProductPhoto('chocolate-cream'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    categoryId: 'frappes-specials',
    description: 'Té matcha preparado con leche.',
    price: 72,
    image: getProductPhoto('matcha-latte'),
    available: true,
    variants: [],
    featured: false,
  },

  // ── Non-Coffee ─────────────────────────────────────────────────────
  {
    id: 'chocolate-caliente',
    name: 'Chocolate caliente',
    categoryId: 'non-coffee',
    description: 'Chocolate cremoso preparado al momento.',
    price: 55,
    image: getProductPhoto('chocolate-caliente'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'chocolate-frio',
    name: 'Chocolate frío',
    categoryId: 'non-coffee',
    description: 'Bebida de chocolate servida con hielo.',
    price: 60,
    image: getProductPhoto('chocolate-frio'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'chai-latte',
    name: 'Chai Latte',
    categoryId: 'non-coffee',
    description: 'Mezcla especiada de chai con leche.',
    price: 65,
    image: getProductPhoto('chai-latte'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'matcha-frio',
    name: 'Matcha frío',
    categoryId: 'non-coffee',
    description: 'Matcha preparado con leche y hielo.',
    price: 72,
    image: getProductPhoto('matcha-frio'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'te-de-temporada',
    name: 'Té de temporada',
    categoryId: 'non-coffee',
    description: 'Infusión caliente de sabores seleccionados.',
    price: 45,
    image: getProductPhoto('te-de-temporada'),
    available: true,
    variants: [],
    featured: false,
  },

  // ── Bakery & Snacks ────────────────────────────────────────────────
  {
    id: 'croissant',
    name: 'Croissant',
    categoryId: 'bakery-snacks',
    description: 'Pan de mantequilla de textura hojaldrada.',
    price: 45,
    image: getProductPhoto('croissant'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'brownie',
    name: 'Brownie',
    categoryId: 'bakery-snacks',
    description: 'Brownie de chocolate con interior suave.',
    price: 42,
    image: getProductPhoto('brownie'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'galleta-de-chocolate',
    name: 'Galleta de chocolate',
    categoryId: 'bakery-snacks',
    description: 'Galleta artesanal con trozos de chocolate.',
    price: 35,
    image: getProductPhoto('galleta-de-chocolate'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'panque-de-vainilla',
    name: 'Panqué de vainilla',
    categoryId: 'bakery-snacks',
    description: 'Rebanada de panqué suave y esponjoso.',
    price: 38,
    image: getProductPhoto('panque-de-vainilla'),
    available: true,
    variants: [],
    featured: false,
  },
  {
    id: 'sandwich-clasico',
    name: 'Sandwich clásico',
    categoryId: 'bakery-snacks',
    description: 'Pan artesanal con jamón, queso y vegetales.',
    price: 75,
    image: getProductPhoto('sandwich-clasico'),
    available: true,
    variants: [],
    featured: false,
  },
];

export interface Personalization {
  id: string;
  name: string;
  /** Nombre corto para etiquetas con variante (p. ej. "Jarabe: Vainilla"). */
  shortName?: string;
  /** Incremento de precio en MXN. 0 = sin costo adicional. */
  priceDelta: number;
  /** 'leche' = elección única dentro del grupo; 'extra' = independiente. */
  group: 'leche' | 'extra';
  /** Variantes disponibles (p. ej. sabores del jarabe), según el documento. */
  choices?: string[];
}

/** Opciones globales de personalización (Contexto_negocio.md §5). */
export const personalizations: Personalization[] = [
  {
    id: 'leche-entera-deslactosada',
    name: 'Leche entera o deslactosada',
    priceDelta: 0,
    group: 'leche',
  },
  { id: 'leche-avena', name: 'Leche de avena', priceDelta: 12, group: 'leche' },
  { id: 'shot-espresso', name: 'Shot adicional de espresso', priceDelta: 15, group: 'extra' },
  {
    id: 'jarabe',
    name: 'Jarabe de vainilla, caramelo o chocolate',
    shortName: 'Jarabe',
    priceDelta: 10,
    group: 'extra',
    choices: ['Vainilla', 'Caramelo', 'Chocolate'],
  },
  { id: 'crema-batida', name: 'Crema batida', priceDelta: 10, group: 'extra' },
  { id: 'tamano-grande', name: 'Tamaño grande', priceDelta: 12, group: 'extra' },
];

/**
 * ¿El producto admite personalizaciones?
 * El documento no detalla qué opciones aplican a cada producto; regla aplicada
 * (por confirmar con el negocio): todas las bebidas (4 categorías) admiten las
 * 6 opciones de personalización y Bakery & Snacks no admite ninguna.
 */
export function canCustomizeProduct(product: Pick<Product, 'categoryId'>): boolean {
  return product.categoryId !== 'bakery-snacks';
}

export function getCategory(categoryId: CategoryId) {
  const category = categories.find((item) => item.id === categoryId);
  if (!category) {
    throw new Error(`Categoría no encontrada: ${categoryId}`);
  }
  return category;
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((product) => product.categoryId === categoryId);
}

/** Productos destacados en el orden definido por el documento. */
export const featuredProducts: Product[] = products.filter((product) => product.featured);
