/**
 * Datos de marca y contacto. Todo lo que aparece en header, footer,
 * botones de WhatsApp y mapa sale de acá: reemplazá estos valores por los reales.
 */
export const SITE = {
  name: 'Tomás',
  descriptor: 'Inmobiliaria',
  fullName: 'Tomás Inmobiliaria',
  tagline: 'Asesoramiento honesto en cada operación',
  intro:
    'Una inmobiliaria moderna que trabaja con profesionalismo, honestidad y ética para que compres, vendas o alquiles con tranquilidad.',
  address: 'Av. Siempreviva 1234, Buenos Aires, Argentina',
  phones: ['2291 57-5338'],
  /** Números en formato internacional, sin "+" ni espacios. */
  whatsapp: {
    ventas: '5492291575338',
    alquileres: '5492291575338',
  },
  email: 'contacto@ejemplo.com',
  foundedYear: 2018,
  broker: { name: 'Tomás Apellido', license: 'Mat. 0000' },
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
  },
  map: { lat: -34.6037, lng: -58.3816 },
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', path: '/', exact: true },
  { label: 'Ventas', path: '/ventas', exact: false },
  { label: 'Alquileres', path: '/alquileres', exact: false },
  { label: 'Mapa', path: '/mapa', exact: false },
  { label: 'Tasación', path: '/tasacion', exact: false },
  { label: 'Nosotros', path: '/nosotros', exact: false },
  { label: 'Contacto', path: '/contacto', exact: false },
] as const;
