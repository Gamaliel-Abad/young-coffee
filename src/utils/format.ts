const numberFormatter = new Intl.NumberFormat('es-MX', {
  maximumFractionDigits: 2,
});

/** Formatea un monto en pesos mexicanos. Ejemplo: 68 → "$68 MXN". */
export function formatPrice(amount: number): string {
  return `$${numberFormatter.format(amount)} MXN`;
}
