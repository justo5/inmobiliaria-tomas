/**
 * Datos de marca y contacto. Todo lo que aparece en header, footer,
 * botones de WhatsApp y mapa sale de acá: reemplazá estos valores por los reales.
 */
export const SITE = {
  name: 'Andrada',
  descriptor: 'Propiedades',
  fullName: 'Andrada Propiedades',
  tagline: 'Asesoramiento honesto en cada operación',
  intro:
    'Una inmobiliaria moderna que trabaja con profesionalismo, honestidad y ética para que compres, vendas o alquiles con tranquilidad.',
  /**
   * Logo principal (header). null = isotipo genérico + nombre.
   * logoLight es la versión para fondos oscuros (footer): el azul marino pasa a blanco.
   * Los favicons están en public/ (favicon.ico, apple-touch-icon.png, icon-512.png).
   */
  logo: '/img/logo.webp' as string | null,
  logoLight: '/img/logo-claro.webp' as string | null,
  /** true = el logo ya trae el nombre escrito, así que no se repite al lado. */
  logoShowsName: true,
  // TODO [COMPLETAR DIRECCIÓN EXACTA]: calle y número de la oficina de Miramar.
  address: 'Miramar, Provincia de Buenos Aires',
  phones: ['2291 57-5338'],
  /** Números en formato internacional, sin "+" ni espacios. */
  whatsapp: {
    ventas: '5492291575338',
    alquileres: '5492291575338',
    // TODO [COMPLETAR NÚMERO]: número que recibe el formulario "Dejanos tu búsqueda".
    busquedas: '5492291575338',
  },
  email: 'andradaprop@hotmail.com',
  foundedYear: 2018,
  // TODO [COMPLETAR]: nombre del corredor y matrícula.
  broker: { name: 'Nombre Apellido', license: 'Mat. 0000' },
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
  },
  /**
   * Ubicación de la oficina en el mapa. TODO [COMPLETAR DIRECCIÓN EXACTA]: hoy apunta al centro de
   * Miramar. Para sacar las coordenadas: Google Maps → clic derecho sobre la oficina → copiar los números.
   */
  map: { lat: -38.2706, lng: -57.8394 },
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
