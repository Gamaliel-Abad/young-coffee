import type { CartSnapshot } from '../types/cart';
import { formatPrice } from '../utils/format';

/** Datos del pedido para la barra: código generado en el sitio y nombre del cliente. */
export interface OrderReference {
  /** Código del pedido, p. ej. `1812-JESSI-K7P4`. */
  code: string;
  /** Nombre del cliente que se muestra en el mensaje. */
  name: string;
}

/**
 * Construye el mensaje de WhatsApp con el resumen del pedido:
 * código y nombre del pedido, líneas con cantidad e importe, personalizaciones,
 * artículos y total.
 */
export function buildOrderMessage(snapshot: CartSnapshot, order: OrderReference): string {
  const lines: string[] = [];

  lines.push('Hola, YOUNG COFFEE. Quiero hacer este pedido desde el sitio web:');
  lines.push('');
  // El código va entre ** para que WhatsApp lo muestre en negritas.
  lines.push(`Código de pedido: **${order.code}**`);
  lines.push(`Nombre: ${order.name}`);
  lines.push('');

  for (const item of snapshot.items) {
    lines.push(`• ${item.quantity} × ${item.name} — ${formatPrice(item.lineTotal)}`);
    for (const option of item.options) {
      lines.push(`   › ${option}`);
    }
  }

  lines.push('');
  lines.push(`Artículos: ${snapshot.totals.itemCount}`);
  lines.push(`Total: ${formatPrice(snapshot.totals.total)}`);
  lines.push('');
  lines.push(
    'Pedido para recoger en la cafetería; al llegar a la barra presentaré mi código de pedido. Quedo pendiente de la confirmación y del tiempo de preparación.',
  );

  return lines.join('\n');
}

/** Devuelve la URL de wa.me con el número (solo dígitos) y el mensaje codificado. */
export function buildWhatsAppUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
