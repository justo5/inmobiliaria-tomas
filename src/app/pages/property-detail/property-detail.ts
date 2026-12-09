import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatArea, formatPrice, galleryOf, OPERATION_LABELS, TYPE_ICONS, TYPE_LABELS } from '../../core/property.model';
import { PropertyService } from '../../core/property.service';
import { SITE } from '../../core/site.config';
import { propertyWaLink } from '../../core/whatsapp';
import { Gallery } from '../../shared/gallery/gallery';
import { Icon } from '../../shared/icon/icon';
import { PropertyCard } from '../../shared/property-card/property-card';

/** Sirve /propiedad/:id. `id` llega de la ruta (withComponentInputBinding). */
@Component({
  selector: 'app-property-detail',
  imports: [RouterLink, Icon, PropertyCard, Gallery],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './property-detail.html',
})
export class PropertyDetail {
  private readonly properties = inject(PropertyService);

  readonly id = input.required<string>();

  protected readonly site = SITE;
  protected readonly property = computed(() => this.properties.byId(Number(this.id())));

  protected readonly gallery = computed(() => galleryOf(this.property()!));
  /** Foto visible en la galería; vuelve a la primera al pasar a otra propiedad. */
  protected readonly current = linkedSignal<unknown, number>({ source: this.property, computation: () => 0 });
  private readonly photos = viewChild(Gallery);

  protected showPhoto(i: number): void {
    this.photos()?.goTo(i);
  }

  protected readonly backPath = computed(() => (this.property()?.operation === 'venta' ? '/ventas' : '/alquileres'));
  protected readonly icon = computed(() => TYPE_ICONS[this.property()!.type]);
  protected readonly typeLabel = computed(() => TYPE_LABELS[this.property()!.type]);
  protected readonly operationLabel = computed(() => OPERATION_LABELS[this.property()!.operation]);
  protected readonly price = computed(() => formatPrice(this.property()!));
  protected readonly area = computed(() => formatArea(this.property()!.area));
  protected readonly whatsapp = computed(() => propertyWaLink(this.property()!));

  protected readonly facts = computed(() => {
    const p = this.property()!;
    return [
      ...(p.area !== null ? [{ icon: 'area' as const, label: 'Superficie total', value: this.area() }] : []),
      ...(p.bedrooms > 0 ? [{ icon: 'bed' as const, label: 'Dormitorios', value: String(p.bedrooms) }] : []),
      ...(p.bathrooms > 0 ? [{ icon: 'bath' as const, label: 'Baños', value: String(p.bathrooms) }] : []),
      ...(p.garages > 0 ? [{ icon: 'car' as const, label: 'Cocheras', value: String(p.garages) }] : []),
    ];
  });

  /** Otras propiedades disponibles del mismo tipo y operación (o del mismo tipo si no hay suficientes). */
  protected readonly related = computed(() => {
    const p = this.property()!;
    const others = this.properties.available().filter((o) => o.id !== p.id && o.type === p.type);
    const sameOperation = others.filter((o) => o.operation === p.operation);
    return (sameOperation.length ? sameOperation : others).slice(0, 3);
  });
}
