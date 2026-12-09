import { Property } from '../core/property.model';

/**
 * Fotos de una propiedad: public/img/properties/<carpeta>/01.webp, 02.webp… (convertidas desde
 * la carpeta "fotos propiedades"). `cover` elige qué foto va de portada; el resto sigue en orden.
 */
function album(folder: string, count: number, cover = 1): Pick<Property, 'image' | 'images'> {
  const all = Array.from({ length: count }, (_, i) => `/img/properties/${folder}/${String(i + 1).padStart(2, '0')}.webp`);
  const [image] = all.splice(cover - 1, 1);
  return { image, images: all };
}

/**
 * Propiedades de Andrada Propiedades.
 *
 * Todo lo marcado [COMPLETAR] falta confirmarlo con la ficha de cada propiedad:
 * - price: null muestra "Precio a confirmar".   - area: null oculta la superficie.
 * - bedrooms / bathrooms / garages: 0 oculta el dato.
 * - operation: se cargaron como 'temporario' (por las fotos parecen alquileres de temporada).
 *   Cambiar a 'venta' o 'alquiler' según corresponda: define en qué página aparecen.
 * - title: títulos provisorios descriptivos, armados a partir de las fotos.
 *
 * Para sumar una propiedad: convertir las fotos a public/img/properties/<carpeta>/ y copiar un bloque.
 */
export const PROPERTIES: Property[] = [
  {
    id: 1,
    code: 'T-001', // [COMPLETAR] código interno
    title: 'Dúplex con pileta y parrilla en complejo Reparo del Muelle', // [COMPLETAR]
    address: 'Complejo Reparo del Muelle', // [COMPLETAR] calle y número
    city: 'Miramar',
    type: 'casa',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('reparo-del-muelle', 16, 13),
  },
  {
    id: 2,
    code: 'T-002', // [COMPLETAR]
    title: 'Departamento La Juana A con vista al mar', // [COMPLETAR]
    address: 'Complejo La Juana, unidad A', // [COMPLETAR]
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('la-juana-a', 21, 6),
  },
  {
    id: 3,
    code: 'T-003', // [COMPLETAR]
    title: 'Departamento La Juana B con hidromasaje', // [COMPLETAR]
    address: 'Complejo La Juana, unidad B', // [COMPLETAR]
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('la-juana-b', 5),
  },
  {
    id: 4,
    code: 'T-004', // [COMPLETAR]
    title: 'Departamento La Juana C', // [COMPLETAR]
    address: 'Complejo La Juana, unidad C', // [COMPLETAR]
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('la-juana-c', 1), // [COMPLETAR] solo vino 1 foto
  },
  {
    id: 5,
    code: 'T-005', // [COMPLETAR]
    title: 'Departamento con balcón en Diagonal Illia', // [COMPLETAR]
    address: 'Diag. Arturo Illia 949', // [COMPLETAR] piso y depto.
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('diag-illia-949', 7, 6),
  },
  {
    id: 6,
    code: 'T-006', // [COMPLETAR]
    title: 'Departamento en piso alto con vista a la ciudad', // [COMPLETAR]
    address: 'Calle 23 esq. 18, edificio Nesva', // [COMPLETAR] piso y depto.
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0, // [COMPLETAR]
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('23-esq-18', 6, 2),
  },
  {
    id: 7,
    code: 'T-007', // [COMPLETAR]
    title: 'Monoambiente con balcón', // [COMPLETAR]
    address: 'Calle 19 N° 839', // [COMPLETAR] piso y depto.
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0,
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    ...album('monoambiente-19-839', 7, 3),
  },
  {
    id: 8,
    code: 'T-008', // [COMPLETAR]
    title: 'Monoambiente en calle 28', // [COMPLETAR]
    address: 'Calle 28 N° 968', // [COMPLETAR] piso y depto.
    city: 'Miramar',
    type: 'departamento',
    operation: 'temporario', // [COMPLETAR]
    price: null, // [COMPLETAR]
    currency: 'ARS',
    bedrooms: 0,
    bathrooms: 0, // [COMPLETAR]
    garages: 0, // [COMPLETAR]
    area: null, // [COMPLETAR]
    featured: true,
    // [COMPLETAR] la carpeta "calle 28 968 monoambiente" vino vacía: sin fotos se muestra un ícono.
  },
];
