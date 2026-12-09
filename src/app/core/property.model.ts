import { IconName } from '../shared/icon/icon';

export type Operation = 'venta' | 'alquiler' | 'temporario';
export type PropertyType = 'casa' | 'departamento' | 'lote' | 'campo' | 'local';
export type Currency = 'USD' | 'ARS';

export interface Property {
  id: number;
  code: string;
  title: string;
  address: string;
  city: string;
  type: PropertyType;
  operation: Operation;
  /** null = precio todavía no informado: se muestra "Precio a confirmar". */
  price: number | null;
  currency: Currency;
  bedrooms: number;
  bathrooms: number;
  garages: number;
  /** Superficie total en m². null = dato todavía no informado (no se muestra). */
  area: number | null;
  featured?: boolean;
  acceptsExchange?: boolean;
  sold?: boolean;
  soldAt?: string;
  /** URL de foto. Si falta se muestra un placeholder por tipo de propiedad. */
  image?: string;
  /** Fotos adicionales que se suman a `image` en la galería del detalle. */
  images?: string[];
}

export interface SearchCriteria {
  operations?: Operation[];
  tipo?: string;
  dormitorios?: string;
  precio?: string;
  ciudad?: string;
}

export const OPERATION_LABELS: Record<Operation, string> = {
  venta: 'Venta',
  alquiler: 'Alquiler',
  temporario: 'Alquiler temporario',
};

export const TYPE_LABELS: Record<PropertyType, string> = {
  casa: 'Casa',
  departamento: 'Departamento',
  lote: 'Lote',
  campo: 'Campo',
  local: 'Local comercial',
};

export const TYPE_ICONS: Record<PropertyType, IconName> = {
  casa: 'home',
  departamento: 'building',
  lote: 'lot',
  campo: 'field',
  local: 'store',
};

export const PRICE_RANGES = [
  { value: '0-50000', label: 'Hasta USD 50.000' },
  { value: '50000-100000', label: 'USD 50.000 – 100.000' },
  { value: '100000-150000', label: 'USD 100.000 – 150.000' },
  { value: '150000-200000', label: 'USD 150.000 – 200.000' },
  { value: '200000-', label: 'Más de USD 200.000' },
] as const;

export function formatPrice(p: Property): string {
  if (p.price === null) return 'Precio a confirmar';
  const amount = new Intl.NumberFormat('es-AR').format(p.price);
  const base = p.currency === 'USD' ? `USD ${amount}` : `$ ${amount}`;
  if (p.operation === 'venta') return base;
  return `${base} / ${p.operation === 'temporario' ? 'noche' : 'mes'}`;
}

export function formatArea(m2: number | null): string {
  if (m2 === null) return '';
  return m2 >= 10000 ? `${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 }).format(m2 / 10000)} ha` : `${m2} m²`;
}

/** Todas las fotos de la propiedad, con la portada primero. */
export function galleryOf(p: Property): string[] {
  return [...(p.image ? [p.image] : []), ...(p.images ?? [])];
}
