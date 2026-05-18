export const API_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  DOMAIN: process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000',
} as const;

export const PRODUCT_CATEGORIES = {
  CAJAS: 'Cajas',
  FLORES: 'Ramos de Flores',
  PELUCHES: 'Peluches',
  PERSONALIZADOS: 'Personalizados',
} as const;