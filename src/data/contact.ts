/**
 * Ubicación, contacto, horarios y redes sociales.
 * Fuente: Contexto_negocio.md (§3, §4, §10).
 *
 * Datos ficticios de prototipo: validar antes de publicar.
 */

/**
 * Número de WhatsApp en formato internacional (solo dígitos).
 * Número proporcionado por el cliente: 55 1956 7264 (CDMX) con prefijo +52.
 */
const whatsappNumber = '525519567264';

export const contact = {
  address: {
    street: 'Av. Copilco 123',
    neighborhood: 'Copilco Universidad',
    borough: 'Coyoacán',
    postalCode: '04360',
    city: 'Ciudad de México',
    full: 'Av. Copilco 123, Copilco Universidad, Coyoacán, 04360, Ciudad de México',
  },
  reference: 'A unos minutos de Ciudad Universitaria',
  directions:
    'Nos encontramos en la zona de Copilco, cerca de Ciudad Universitaria. Puedes llegar caminando desde la estación Copilco del Metro o utilizando las rutas de transporte público que conectan con la zona universitaria.',
  /** Prefijo +52 asumido por la ubicación en CDMX; por confirmar. */
  phone: {
    label: '55 0000 1234',
    href: 'tel:+525500001234',
  },
  /** Enlace wa.me con el número del cliente (55 1956 7264) y prefijo +52. */
  whatsapp: {
    label: '55 1956 7264',
    number: whatsappNumber,
    href: `https://wa.me/${whatsappNumber}`,
  },
  email: {
    label: 'hola@youngcoffee.mx',
    href: 'mailto:hola@youngcoffee.mx',
  },
  /**
   * Enlace de búsqueda en Google Maps construido con la dirección del documento.
   * El mapa embebido usa `mapsEmbedUrl` (búsqueda por dirección, sin API key);
   * el perfil oficial de Google Maps sigue pendiente de creación.
   */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Copilco+123%2C+Copilco+Universidad%2C+Coyoac%C3%A1n%2C+04360%2C+Ciudad+de+M%C3%A9xico',
  /**
   * Mapa interactivo de Google Maps embebido por búsqueda de la dirección (sin API key).
   * La dirección es ficticia de prototipo; sustituir por la ubicación real antes de publicar.
   */
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Av.+Copilco+123%2C+Copilco+Universidad%2C+Coyoac%C3%A1n%2C+04360%2C+Ciudad+de+M%C3%A9xico&z=16&hl=es&output=embed',
};

export interface DaySchedule {
  day: string;
  time: string;
}

export const hours: DaySchedule[] = [
  { day: 'Lunes', time: '08:00 – 20:00' },
  { day: 'Martes', time: '08:00 – 20:00' },
  { day: 'Miércoles', time: '08:00 – 20:00' },
  { day: 'Jueves', time: '08:00 – 21:00' },
  { day: 'Viernes', time: '08:00 – 21:00' },
  { day: 'Sábado', time: '09:00 – 21:00' },
  { day: 'Domingo', time: '10:00 – 18:00' },
];

export const hoursSpecialNote = {
  label: 'Horario especial',
  text: 'Durante periodos vacacionales y días festivos los horarios pueden cambiar.',
};

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'tiktok';
  name: string;
  handle: string;
  /**
   * URL del perfil. Todas son ficticias de prototipo y deben validarse antes de publicar:
   * Instagram y TikTok se derivan del usuario indicado en el documento;
   * Facebook usa una URL inventada (/youngcoffeemx) porque el documento solo da el nombre.
   */
  url: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@youngcoffee.mx',
    url: 'https://www.instagram.com/youngcoffee.mx/',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Young Coffee MX',
    /** URL ficticia creada para el prototipo; sustituir por la página oficial. */
    url: 'https://www.facebook.com/youngcoffeemx',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@youngcoffee.mx',
    url: 'https://www.tiktok.com/@youngcoffee.mx',
  },
];
