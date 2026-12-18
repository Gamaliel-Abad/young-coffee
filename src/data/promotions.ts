/**
 * Promociones y beneficios.
 * Fuente: Contexto_negocio.md §8.
 *
 * Nota: "Lunes de Mocha" y "Jueves de Cold Brew" son dos ofertas de día de la
 * semana inventadas para el prototipo a petición del cliente; sustituyen a
 * Loyalty Card y Temporadas del documento original.
 *
 * Datos ficticios de prototipo: validar antes de publicar.
 */

export interface Promotion {
  id: string;
  name: string;
  description: string;
  /** Precio o condición destacada, si el documento la separa del texto. */
  highlight: string | null;
  conditions: string[];
}

export const promotions: Promotion[] = [
  {
    id: 'promo-student',
    name: 'Promo Student',
    description:
      'Presenta tu credencial universitaria vigente y recibe 10% de descuento en bebidas seleccionadas.',
    highlight: null,
    conditions: [
      'Vigencia: lunes a viernes.',
      'Horario: 08:00 a 16:00.',
      'No acumulable con otras promociones.',
    ],
  },
  {
    id: 'coffee-combo',
    name: 'Coffee Combo',
    description: 'Una bebida caliente o fría acompañada de una pieza de panadería.',
    highlight: 'Precio especial: $89 MXN.',
    conditions: [],
  },
  {
    id: 'friday-mood',
    name: 'Friday Mood',
    description: 'Todos los viernes disfruta 2 Iced Lattes por $110 MXN.',
    highlight: null,
    conditions: [
      'Disponible durante todo el horario de atención.',
      'No aplica para personalizaciones especiales.',
    ],
  },
  {
    id: 'mocha-monday',
    name: 'Lunes de Mocha',
    description: 'Todos los lunes, tu Mocha Latte a $52 MXN.',
    highlight: null,
    conditions: [
      'Disponible durante todo el horario de atención.',
      'No acumulable con otras promociones.',
    ],
  },
  {
    id: 'cold-brew-thursday',
    name: 'Jueves de Cold Brew',
    description:
      'Todos los jueves, tu Cold Brew a $49 MXN. Café infusionado en frío durante varias horas.',
    highlight: null,
    conditions: [
      'Disponible durante todo el horario de atención.',
      'No acumulable con otras promociones.',
    ],
  },
];
