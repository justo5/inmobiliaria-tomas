import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Operation } from '../../core/property.model';
import { PropertyService } from '../../core/property.service';
import { Icon } from '../../shared/icon/icon';
import { PropertyCard } from '../../shared/property-card/property-card';
import { SearchBox } from '../../shared/search-box/search-box';
import { RouterLink } from '@angular/router';

/**
 * Sirve /ventas y /alquileres. `scope` viene de la data de la ruta y el resto
 * de los filtros de los query params (withComponentInputBinding).
 */
@Component({
  selector: 'app-listing',
  imports: [RouterLink, Icon, PropertyCard, SearchBox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './listing.html',
})
export class Listing {
  private readonly properties = inject(PropertyService);

  readonly scope = input.required<'venta' | 'alquiler'>();
  readonly operacion = input<string>();
  readonly tipo = input<string>();
  readonly dormitorios = input<string>();
  readonly precio = input<string>();
  readonly ciudad = input<string>();

  protected readonly filters = computed(() => ({
    operacion: this.operacion(),
    tipo: this.tipo(),
    dormitorios: this.dormitorios(),
    precio: this.precio(),
    ciudad: this.ciudad(),
  }));

  protected readonly results = computed(() => {
    const operations: Operation[] = this.scope() === 'venta' ? ['venta'] : this.operacion() ? [this.operacion() as Operation] : ['alquiler', 'temporario'];
    return this.properties.search({ ...this.filters(), operations });
  });

  protected readonly title = computed(() => (this.scope() === 'venta' ? 'Propiedades en venta' : 'Alquileres'));
}
