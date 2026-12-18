/**
 * Carrito de WhatsApp — tipos y contrato entre la interfaz (Astro) y la lógica cliente.
 *
 * El almacenamiento (localStorage) solo guarda líneas mínimas `CartLine`
 * ({ productId, quantity, optionIds, choices }); los nombres, precios,
 * personalizaciones y totales se derivan siempre del catálogo serializado
 * desde src/data/menu.ts (fuente de verdad).
 *
 * Ganchos de la interfaz:
 *
 * Tarjetas de producto
 *   [data-cart-add="<productId>"]            botón "Agregar" (sin personalización)
 *   [data-cart-customize="<productId>"]      botón "Personalizar" (abre el diálogo)
 *
 * Diálogo de personalización
 *   [data-customizer]                        <dialog>
 *   [data-customizer-form]                   <form> interno
 *   [data-customizer-name]                   nombre del producto
 *   [data-customizer-base]                   precio base
 *   [data-customizer-media]                  placa con el recorte del producto (se oculta si no hay)
 *   [data-customizer-img]                    <img> del vaso del producto en personalización
 *   [data-customizer-options]                contenedor de opciones (lo pinta el script)
 *   [data-customizer-price]                  precio del artículo con opciones
 *   [data-customizer-add]                    botón "Agregar al carrito · $…" / "Guardar cambios · $…"
 *   [data-customizer-close]                  botones de cierre
 *   El mismo diálogo se reutiliza para editar las opciones de una línea del carrito
 *   (se precargan sus opciones y al guardar se actualiza esa línea).
 *
 * Header
 *   [data-cart-link]                         enlace al carrito (aria-label dinámico)
 *   [data-cart-count]                        contador de artículos
 *
 * Sección del carrito
 *   [data-cart]                              sección del carrito
 *   [data-cart-empty]                        estado vacío
 *   [data-cart-items]                        <ul> de líneas
 *   [data-cart-item-template]                <template> de línea
 *   [data-cart-item]                         línea (data-cart-key, data-product-id)
 *     [data-cart-item-name]
 *     [data-cart-item-unit-price]
 *     [data-cart-item-options]               <ul> de personalizaciones
 *     [data-cart-item-quantity]
 *     [data-cart-item-subtotal]
 *     [data-cart-action="decrement" | "increment" | "edit" | "remove"]
 *   [data-cart-clear]                        botón "Vaciar carrito"
 *   [data-cart-live]                         región aria-live con el resumen
 *
 * Resumen
 *   [data-cart-summary]
 *   [data-cart-items-count]                  número total de artículos
 *   [data-cart-total]
 *   [data-order-name]                        input del nombre del cliente (obligatorio para finalizar)
 *   [data-order-name-error]                  mensaje de validación del nombre
 *   [data-order-code-panel]                  panel "Tu código de pedido" (oculto hasta finalizar)
 *   [data-order-code-value]                  código generado: DDMM-NOMBRE-LNLN (día y mes, sin año)
 *   [data-cart-checkout]                     "Finalizar pedido por WhatsApp": valida nombre, genera el
 *                                            código y abre la ventana emergente antes de WhatsApp
 *
 * Ventana emergente del código (se muestra antes de pasar a WhatsApp)
 *   [data-order-dialog]                      <dialog> con el código del pedido
 *   [data-order-dialog-code]                 código grande
 *   [data-order-dialog-name]                 nombre del cliente
 *   [data-order-continue]                    "Continuar a WhatsApp": abre wa.me con el mensaje y el código
 *   [data-order-dialog-close]                "Volver" y botón de cierre
 *
 * Datos y feedback
 *   script[type="application/json"][data-cart-catalog]   catálogo + personalizaciones + WhatsApp
 *   [data-cart-toast] / [data-cart-toast-text]           aviso breve con enlace "Ver carrito"
 */

export type PersonalizationGroup = 'leche' | 'extra';

export interface CatalogProduct {
  id: string;
  name: string;
  /** Precio base en MXN. */
  price: number;
  customizable: boolean;
  /** URL optimizada (320 px, WebP) del recorte para el diálogo; `null` si no aplica (panadería). */
  image: string | null;
}

export interface CatalogPersonalization {
  id: string;
  name: string;
  /** Nombre corto para etiquetas con variante (p. ej. "Jarabe: Vainilla"). */
  shortName?: string;
  /** Incremento en MXN; 0 = sin costo adicional. */
  priceDelta: number;
  group: PersonalizationGroup;
  /** Variantes disponibles (p. ej. sabores del jarabe). */
  choices?: string[];
}

export interface CartCatalog {
  /** Número de WhatsApp en formato internacional (solo dígitos). */
  whatsapp: string;
  products: CatalogProduct[];
  personalizations: CatalogPersonalization[];
}

/** Línea mínima que se persiste en localStorage. */
export interface CartLine {
  productId: string;
  quantity: number;
  optionIds: string[];
  /** Variante elegida por opción con `choices` (optionId → sabor). */
  choices: Record<string, string>;
}

/** Entrada para agregar una línea (cantidad por defecto: 1). */
export interface CartLineInput {
  productId: string;
  optionIds?: string[];
  choices?: Record<string, string>;
  quantity?: number;
}

/** Línea resuelta contra el catálogo actual, lista para pintar. */
export interface CartItemView {
  /** Firma única de la línea (producto + personalización). */
  key: string;
  productId: string;
  name: string;
  basePrice: number;
  /** Precio base + personalizaciones, en MXN. */
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  /** Etiquetas legibles de las personalizaciones elegidas. */
  options: string[];
}

export interface CartTotals {
  /** Suma de cantidades. */
  itemCount: number;
  /** Número de líneas distintas. */
  lineCount: number;
  /** Suma de los subtotales de línea, en MXN. */
  subtotal: number;
  /** Total del pedido en MXN (sin cargos de envío: se recoge en la cafetería). */
  total: number;
  currency: 'MXN';
}

export interface CartSnapshot {
  items: CartItemView[];
  totals: CartTotals;
}
