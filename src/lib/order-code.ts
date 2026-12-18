/**
 * Código de pedido para recoger en barra.
 *
 * Formato: `DDMM-NOMBRE-LNLN`
 * - `DDMM`: día y mes de hoy en Ciudad de México (sin año).
 * - `NOMBRE`: primer nombre del cliente, en mayúsculas, sin acentos y sin espacios (máx. 10 letras).
 * - `LNLN`: 4 caracteres aleatorios intercalados: letra, número, letra, número.
 *
 * Ejemplo: `1812-JESSI-K7P4`.
 *
 * El sufijo usa 24 letras (sin I ni O) y 8 dígitos (sin 0 ni 1): 24 × 8 × 24 × 8 =
 * 36 864 combinaciones por nombre y día, así que repetir un código el mismo día es
 * muy improbable. Además, el navegador recuerda los códigos emitidos hoy en
 * localStorage y evita repetir uno ya usado. La combinación de día/mes + nombre +
 * sufijo hace que dos clientes con nombres distintos (o en días distintos) no
 * compartan código.
 */

/** Clave de localStorage con los códigos emitidos (solo se conservan los del día). */
export const ORDER_CODES_STORAGE_KEY = 'young-coffee:order-codes:v1';

/** Zona horaria usada para la fecha del código. */
export const ORDER_TIME_ZONE = 'America/Mexico_City';

/** Letras del sufijo aleatorio: sin I ni O para evitar confusiones al dictarlo. */
export const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Dígitos del sufijo aleatorio: sin 0 ni 1 para evitar confusiones al dictarlo. */
export const CODE_DIGITS = '23456789';

const MAX_NAME_LENGTH = 40;
const MAX_NAME_TOKEN_LENGTH = 10;
const MAX_SUFFIX_ATTEMPTS = 30;
const FALLBACK_NAME_TOKEN = 'CLIENTE';

/** Limpia el nombre escrito por el cliente: recorta, une espacios y quita caracteres de control. */
export function cleanDisplayName(raw: string): string {
  return raw
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LENGTH)
    .trim();
}

/**
 * Convierte el nombre en la parte del código: primer nombre, sin acentos,
 * solo A-Z, en mayúsculas, máximo 10 letras. Si no hay letras, usa `CLIENTE`.
 */
export function codeNameToken(displayName: string): string {
  const firstWord = cleanDisplayName(displayName).split(' ')[0] ?? '';
  const token = firstWord
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, MAX_NAME_TOKEN_LENGTH);
  return token || FALLBACK_NAME_TOKEN;
}

/** Día y mes como `DDMM` en la zona horaria indicada (por defecto, Ciudad de México); sin año. */
export function dateStampFor(date: Date = new Date(), timeZone: string = ORDER_TIME_ZONE): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    day: '2-digit',
    month: '2-digit',
  }).formatToParts(date);
  const pick = (type: string): string => parts.find((part) => part.type === type)?.value ?? '';
  return `${pick('day')}${pick('month')}`;
}

function pickChar(alphabet: string, random: () => number): string {
  const value = random();
  const normalized = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.999999) : 0;
  return alphabet[Math.floor(normalized * alphabet.length)] ?? alphabet[0];
}

/** Combinación aleatoria de 2 letras y 2 números intercalados: letra, número, letra, número. */
export function randomCodeSuffix(random: () => number = Math.random): string {
  return (
    pickChar(CODE_LETTERS, random) +
    pickChar(CODE_DIGITS, random) +
    pickChar(CODE_LETTERS, random) +
    pickChar(CODE_DIGITS, random)
  );
}

export interface OrderCodeInput {
  name: string;
  date?: Date;
  timeZone?: string;
  random?: () => number;
  /** Códigos ya emitidos hoy (se evita repetirlos). */
  issued?: Iterable<string>;
}

export interface OrderCode {
  /** Código completo, p. ej. `1812-JESSI-K7P4`. */
  code: string;
  /** Día y mes del pedido como `DDMM`. */
  dateStamp: string;
  /** Primer nombre normalizado incluido en el código. */
  nameToken: string;
  /** Sufijo aleatorio `LNLN`. */
  suffix: string;
  /** Nombre limpio para mostrar y enviar en el mensaje. */
  displayName: string;
}

/** Genera el código del pedido evitando (hasta 30 intentos) los ya emitidos hoy. */
export function buildOrderCode(input: OrderCodeInput): OrderCode {
  const displayName = cleanDisplayName(input.name);
  const nameToken = codeNameToken(displayName);
  const dateStamp = dateStampFor(input.date ?? new Date(), input.timeZone);
  const issued = new Set(input.issued ?? []);
  const random = input.random ?? Math.random;

  let suffix = randomCodeSuffix(random);
  let code = `${dateStamp}-${nameToken}-${suffix}`;
  for (let attempt = 1; attempt < MAX_SUFFIX_ATTEMPTS && issued.has(code); attempt += 1) {
    suffix = randomCodeSuffix(random);
    code = `${dateStamp}-${nameToken}-${suffix}`;
  }

  return { code, dateStamp, nameToken, suffix, displayName };
}

type ReadableStorage = Pick<Storage, 'getItem'>;
type WritableStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** Recupera los códigos emitidos hoy (ignora fechas anteriores y datos corruptos). */
export function loadIssuedCodes(storage: ReadableStorage | null, dateStamp: string): Set<string> {
  const codes = new Set<string>();
  if (!storage) return codes;
  try {
    const raw = storage.getItem(ORDER_CODES_STORAGE_KEY);
    if (!raw) return codes;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return codes;
    for (const item of parsed) {
      if (typeof item === 'string' && item.startsWith(`${dateStamp}-`)) codes.add(item);
    }
  } catch {
    /* almacenamiento bloqueado o corrupto: se sigue sin historial */
  }
  return codes;
}

/** Guarda el código emitido junto con los del mismo día (descarta los de días previos). */
export function rememberIssuedCode(
  storage: WritableStorage | null,
  dateStamp: string,
  code: string,
): void {
  if (!storage) return;
  try {
    const codes = loadIssuedCodes(storage, dateStamp);
    codes.add(code);
    storage.setItem(ORDER_CODES_STORAGE_KEY, JSON.stringify([...codes]));
  } catch {
    /* sin persistencia: el código generado sigue siendo válido */
  }
}
