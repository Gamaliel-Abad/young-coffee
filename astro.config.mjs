// @ts-check
import { defineConfig } from 'astro/config';

// Fase 1: sin integraciones externas ni dependencias adicionales.
export default defineConfig({
  // Dominio indicado en Contexto_negocio.md ("Sitio web"). Por confirmar el protocolo/URL final.
  site: 'https://www.youngcoffee.mx',
  devToolbar: { enabled: false },
});
