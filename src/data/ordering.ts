/**
 * Modalidades de atención, proceso de pedidos por WhatsApp y métodos de pago.
 * Fuente: Contexto_negocio.md §6 y §12 (preguntas frecuentes).
 */

export interface ServiceModality {
  id: string;
  name: string;
  available: boolean;
  description: string;
}

export const serviceModalities: ServiceModality[] = [
  {
    id: 'consumo-establecimiento',
    name: 'Consumo en establecimiento',
    available: true,
    description: 'Disfruta tus bebidas dentro de la cafetería.',
  },
  {
    id: 'pedidos-para-llevar',
    name: 'Pedidos para llevar',
    available: true,
    description: 'Ordena y recoge tu pedido.',
  },
  {
    id: 'pedidos-whatsapp',
    name: 'Pedidos por WhatsApp',
    available: true,
    description: 'Consulta el menú y realiza pedidos.',
  },
  {
    id: 'pedidos-telefonicos',
    name: 'Pedidos telefónicos',
    available: true,
    description: 'Comunícate directamente con nosotros.',
  },
  {
    id: 'delivery-propio',
    name: 'Delivery propio',
    available: false,
    description: 'Actualmente no contamos con reparto propio.',
  },
  {
    id: 'plataformas-entrega',
    name: 'Plataformas de entrega',
    available: false,
    description: 'Servicio todavía no disponible.',
  },
  {
    id: 'reservaciones',
    name: 'Reservaciones',
    available: false,
    description: 'Atendemos por orden de llegada.',
  },
  {
    id: 'eventos-pequenos',
    name: 'Eventos pequeños',
    available: true,
    description:
      'Espacio disponible para reuniones creativas y actividades universitarias, sujeto a disponibilidad.',
  },
];

/** Pasos del proceso de pedidos por WhatsApp (en orden). */
export const whatsappOrderSteps: string[] = [
  'Consulta nuestro menú.',
  'Envíanos los productos que deseas ordenar.',
  'Confirma tu pedido con nuestro equipo.',
  'Recibe el tiempo estimado de preparación.',
  'Recoge tu pedido en la cafetería.',
];

export const paymentNote = 'Aceptamos efectivo y tarjetas de débito y crédito.';
