import { computed, Injectable, signal } from '@angular/core';
import { PROPERTIES } from '../data/properties';
import { Property, SearchCriteria } from './property.model';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private readonly all = signal<Property[]>(PROPERTIES);

  readonly available = computed(() => this.all().filter((p) => !p.sold));
  readonly featured = computed(() => this.available().filter((p) => p.featured));
  readonly sold = computed(() => this.all().filter((p) => p.sold));
  readonly cities = computed(() =>
    [...new Set(this.available().map((p) => p.city))].sort((a, b) => a.localeCompare(b, 'es')),
  );

  byId(id: number): Property | undefined {
    return this.all().find((p) => p.id === id);
  }

  search(c: SearchCriteria): Property[] {
    const [min, max] = parseRange(c.precio);
    const bedrooms = c.dormitorios === undefined || c.dormitorios === '' ? null : Number(c.dormitorios);

    return this.available().filter((p) => {
      if (c.operations?.length && !c.operations.includes(p.operation)) return false;
      if (c.tipo && p.type !== c.tipo) return false;
      if (c.ciudad && p.city !== c.ciudad) return false;
      if (bedrooms !== null && (bedrooms >= 7 ? p.bedrooms < 7 : p.bedrooms !== bedrooms)) return false;
      // Los rangos de precio están expresados en USD: las publicaciones en pesos quedan afuera.
      if ((min !== null || max !== null) && (p.currency !== 'USD' || p.price === null || !inRange(p.price, min, max))) return false;
      return true;
    });
  }
}

function parseRange(range?: string): [number | null, number | null] {
  if (!range) return [null, null];
  const [min, max] = range.split('-');
  return [min ? Number(min) : null, max ? Number(max) : null];
}

function inRange(value: number, min: number | null, max: number | null): boolean {
  return (min === null || value >= min) && (max === null || value <= max);
}
