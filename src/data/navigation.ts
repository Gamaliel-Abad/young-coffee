/**
 * Enlaces de navegación del sitio.
 * Las categorías del menú se enlazan desde src/data/menu.ts.
 */

export interface NavLink {
  label: string;
  href: string;
}

/** Navegación principal del header (el enlace al menú y el carrito van aparte). */
export const mainNav: NavLink[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Destacados', href: '/#destacados' },
  { label: 'Promociones', href: '/#promociones' },
  { label: 'Experiencia', href: '/#experiencia' },
  { label: 'Ubicación', href: '/#ubicacion' },
];

/** Enlaces del footer a páginas y secciones del inicio. */
export const footerExploreNav: NavLink[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Menú', href: '/menu' },
  { label: 'Productos destacados', href: '/#destacados' },
  { label: 'Promociones', href: '/#promociones' },
  { label: 'Experiencia', href: '/#experiencia' },
  { label: 'Ubicación', href: '/#ubicacion' },
];
