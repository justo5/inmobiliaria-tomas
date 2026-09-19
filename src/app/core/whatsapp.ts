import { Property } from './property.model';
import { SITE } from './site.config';

export function waLink(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function propertyWaLink(p: Property): string {
  const number = p.operation === 'venta' ? SITE.whatsapp.ventas : SITE.whatsapp.alquileres;
  return waLink(number, `Hola! Me interesa la propiedad ${p.code} - ${p.address}, ${p.city}. ¿Sigue disponible?`);
}
