import type {
  CartCatalog,
  CartItemView,
  CartLine,
  CartLineInput,
  CartSnapshot,
  CartTotals,
  CatalogPersonalization,
  CatalogProduct,
} from '../types/cart';
import { formatPrice } from '../utils/format';

/** Clave de localStorage donde se guarda el carrito. */
export const CART_STORAGE_KEY = 'young-coffee:cart:v1';

/** Cantidad máxima por línea. */
export const MAX_QUANTITY = 99;

const STORAGE_VERSION = 1;

/** Interfaz mínima de almacenamiento (permite inyectar uno falso en pruebas). */
export type CartStorage = Pick<Storage, 'getItem' | 'setItem'>;

function clampQuantity(value: unknown): number {
  const parsed = typeof value === 'number' && Number.isFinite(value) ? Math.floor(value) : 1;
  return Math.min(MAX_QUANTITY, Math.max(1, parsed));
}

function findProduct(catalog: CartCatalog, productId: string): CatalogProduct | undefined {
  return catalog.products.find((product) => product.id === productId);
}

function findOption(
  catalog: CartCatalog,
  optionId: string,
): CatalogPersonalization | undefined {
  return catalog.personalizations.find((option) => option.id === optionId);
}

function isMilkOption(catalog: CartCatalog, optionId: string): boolean {
  return findOption(catalog, optionId)?.group === 'leche';
}

/**
 * Normaliza las personalizaciones elegidas:
 * - solo acepta opciones conocidas del catálogo (en orden canónico);
 * - no permite más de una opción del grupo "leche";
 * - exige una variante válida (o la primera por defecto) para opciones con `choices`;
 * - un producto no personalizable ignora cualquier opción.
 */
export function normalizeOptions(
  catalog: CartCatalog,
  customizable: boolean,
  optionIdsInput: unknown,
  choicesInput: unknown,
): { optionIds: string[]; choices: Record<string, string> } {
  const optionIds: string[] = [];
  const choices: Record<string, string> = {};

  if (!customizable) return { optionIds, choices };

  const requested = new Set(
    Array.isArray(optionIdsInput)
      ? optionIdsInput.filter((value): value is string => typeof value === 'string')
      : [],
  );
  const rawChoices =
    choicesInput && typeof choicesInput === 'object'
      ? (choicesInput as Record<string, unknown>)
      : {};

  for (const option of catalog.personalizations) {
    if (!requested.has(option.id)) continue;
    if (
      option.group === 'leche' &&
      optionIds.some((id) => isMilkOption(catalog, id))
    ) {
      continue;
    }
    optionIds.push(option.id);
    if (option.choices && option.choices.length > 0) {
      const raw = rawChoices[option.id];
      choices[option.id] =
        typeof raw === 'string' && option.choices.includes(raw) ? raw : option.choices[0];
    }
  }

  return { optionIds, choices };
}

/** Firma estable de una línea: producto + opciones ordenadas + variantes elegidas. */
export function lineKey(line: Pick<CartLine, 'productId' | 'optionIds' | 'choices'>): string {
  const options = [...line.optionIds].sort().join(',');
  const choices = [...line.optionIds]
    .sort()
    .filter((id) => line.choices[id] !== undefined)
    .map((id) => `${id}:${line.choices[id]}`)
    .join(',');
  return `${line.productId}|${options}|${choices}`;
}

/** Describe una opción como etiqueta legible. Ej.: "Leche de avena (+$12 MXN)". */
export function describeOption(option: CatalogPersonalization, choice?: string): string {
  const price = option.priceDelta > 0 ? ` (+${formatPrice(option.priceDelta)})` : '';
  if (option.choices && option.choices.length > 0 && choice) {
    return `${option.shortName ?? option.name}: ${choice}${price}`;
  }
  return `${option.name}${price}`;
}

function normalizeLine(catalog: CartCatalog, raw: unknown): CartLine | null {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;
  const productId = typeof record.productId === 'string' ? record.productId : '';
  const product = findProduct(catalog, productId);
  if (!product) return null;

  const quantity = clampQuantity(record.quantity);
  const { optionIds, choices } = normalizeOptions(
    catalog,
    product.customizable,
    record.optionIds,
    record.choices,
  );
  return { productId, quantity, optionIds, choices };
}

function normalizeLines(catalog: CartCatalog, rawLines: unknown): CartLine[] {
  if (!Array.isArray(rawLines)) return [];
  const merged = new Map<string, CartLine>();
  for (const raw of rawLines) {
    const line = normalizeLine(catalog, raw);
    if (!line) continue;
    const key = lineKey(line);
    const existing = merged.get(key);
    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + line.quantity);
    } else {
      merged.set(key, line);
    }
  }
  return [...merged.values()];
}

/** Deriva la vista completa del carrito (líneas con precios + totales) desde el catálogo actual. */
export function buildSnapshot(catalog: CartCatalog, lines: CartLine[]): CartSnapshot {
  const items: CartItemView[] = [];

  for (const line of lines) {
    const product = findProduct(catalog, line.productId);
    if (!product) continue;

    const options = line.optionIds
      .map((id) => findOption(catalog, id))
      .filter((option): option is CatalogPersonalization => Boolean(option));
    const unitPrice = product.price + options.reduce((sum, option) => sum + option.priceDelta, 0);
    const quantity = clampQuantity(line.quantity);

    items.push({
      key: lineKey(line),
      productId: product.id,
      name: product.name,
      basePrice: product.price,
      unitPrice,
      quantity,
      lineTotal: unitPrice * quantity,
      options: options.map((option) => describeOption(option, line.choices[option.id])),
    });
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const totals: CartTotals = {
    itemCount,
    lineCount: items.length,
    subtotal,
    total: subtotal,
    currency: 'MXN',
  };

  return { items, totals };
}

export interface CartStore {
  getSnapshot(): CartSnapshot;
  getLines(): CartLine[];
  subscribe(listener: (snapshot: CartSnapshot) => void): () => void;
  /** Agrega una línea (o suma cantidad si ya existe la misma configuración). */
  add(input: CartLineInput): CartLine | null;
  /**
   * Cambia las personalizaciones de una línea existente conservando su cantidad.
   * Si la nueva configuración coincide con otra línea, fusiona cantidades (tope 99).
   * Devuelve `false` si la línea ya no existe o el producto no es válido.
   */
  update(key: string, input: Pick<CartLineInput, 'optionIds' | 'choices'>): boolean;
  increment(key: string): void;
  decrement(key: string): void;
  remove(key: string): void;
  clear(): void;
  /** Relee el almacenamiento (p. ej. cambios hechos en otra pestaña). */
  reload(): void;
}

function resolveDefaultStorage(): CartStorage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const probe = '__yc_cart_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Crea el store del carrito.
 * - `storage` omitido: usa `window.localStorage` si está disponible.
 * - `storage: null`: funciona solo en memoria (sin persistencia).
 */
export function createCartStore(
  catalog: CartCatalog,
  storage?: CartStorage | null,
): CartStore {
  const backing = storage === undefined ? resolveDefaultStorage() : storage;
  const listeners = new Set<(snapshot: CartSnapshot) => void>();
  let lines: CartLine[] = [];

  const persist = () => {
    if (!backing) return;
    try {
      backing.setItem(CART_STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, lines }));
    } catch {
      /* Sin persistencia disponible: el carrito sigue en memoria. */
    }
  };

  const read = () => {
    if (!backing) {
      lines = [];
      return;
    }
    try {
      const raw = backing.getItem(CART_STORAGE_KEY);
      if (!raw) {
        lines = [];
        return;
      }
      const parsed = JSON.parse(raw) as { version?: number; lines?: unknown };
      lines = normalizeLines(catalog, parsed?.lines);
    } catch {
      lines = [];
    }
  };

  const emit = () => {
    const snapshot = buildSnapshot(catalog, lines);
    listeners.forEach((listener) => listener(snapshot));
  };

  read();

  const add = (input: CartLineInput): CartLine | null => {
    const product = findProduct(catalog, input.productId);
    if (!product) return null;

    const normalized = normalizeLine(catalog, {
      productId: input.productId,
      quantity: input.quantity ?? 1,
      optionIds: input.optionIds ?? [],
      choices: input.choices ?? {},
    });
    if (!normalized) return null;

    const key = lineKey(normalized);
    const existing = lines.find((line) => lineKey(line) === key);
    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + normalized.quantity);
    } else {
      lines.push(normalized);
    }
    persist();
    emit();
    return normalized;
  };

  const update = (key: string, input: Pick<CartLineInput, 'optionIds' | 'choices'>): boolean => {
    const index = lines.findIndex((item) => lineKey(item) === key);
    if (index < 0) return false;
    const current = lines[index];

    const normalized = normalizeLine(catalog, {
      productId: current.productId,
      quantity: current.quantity,
      optionIds: input.optionIds ?? [],
      choices: input.choices ?? {},
    });
    if (!normalized) return false;

    const nextKey = lineKey(normalized);
    if (nextKey === key) return true;

    const mergeIndex = lines.findIndex((item, i) => i !== index && lineKey(item) === nextKey);
    if (mergeIndex >= 0) {
      lines[mergeIndex].quantity = Math.min(MAX_QUANTITY, lines[mergeIndex].quantity + normalized.quantity);
      lines.splice(index, 1);
    } else {
      lines[index] = normalized;
    }
    persist();
    emit();
    return true;
  };

  const increment = (key: string) => {
    const line = lines.find((item) => lineKey(item) === key);
    if (!line || line.quantity >= MAX_QUANTITY) return;
    line.quantity += 1;
    persist();
    emit();
  };

  const decrement = (key: string) => {
    const line = lines.find((item) => lineKey(item) === key);
    if (!line || line.quantity <= 1) return;
    line.quantity -= 1;
    persist();
    emit();
  };

  const remove = (key: string) => {
    const next = lines.filter((item) => lineKey(item) !== key);
    if (next.length === lines.length) return;
    lines = next;
    persist();
    emit();
  };

  const clear = () => {
    if (lines.length === 0) return;
    lines = [];
    persist();
    emit();
  };

  const reload = () => {
    read();
    emit();
  };

  return {
    getSnapshot: () => buildSnapshot(catalog, lines),
    getLines: () => lines.map((line) => ({ ...line, optionIds: [...line.optionIds], choices: { ...line.choices } })),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    add,
    update,
    increment,
    decrement,
    remove,
    clear,
    reload,
  };
}
