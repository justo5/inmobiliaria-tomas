import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { propertyWaLink } from '../../core/whatsapp';
import { formatArea, formatPrice, galleryOf, OPERATION_LABELS, Property, TYPE_ICONS, TYPE_LABELS } from '../../core/property.model';
import { Gallery } from '../gallery/gallery';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-property-card',
  imports: [RouterLink, Icon, Gallery],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = property();
    <article class="card" [class.card--sold]="p.sold">
      <div class="card__media" [class]="'card__media ph--' + p.type">
        @if (photos().length) {
          <app-gallery [photos]="photos()" [alt]="p.title" [linked]="true" (open)="openDetail()" />
        } @else {
          <app-icon [name]="icon()" />
        }
        <span class="badge badge--type">{{ typeLabel() }}</span>
        @if (p.sold) {
          <span class="ribbon">VENDIDA</span>
        } @else {
          <span class="badge badge--op">{{ operationLabel() }}</span>
        }
      </div>

      <div class="card__body">
        <p class="card__code">{{ p.code }} · {{ p.city }}</p>
        <h3 class="card__title">
          <a class="card__link" [routerLink]="['/propiedad', p.id]">{{ p.title }}</a>
        </h3>
        <p class="card__address"><app-icon name="pin" /> {{ p.address }}</p>

        <ul class="card__stats">
          @if (p.bedrooms > 0) {
            <li title="Dormitorios"><app-icon name="bed" /> {{ p.bedrooms }}</li>
          }
          @if (p.bathrooms > 0) {
            <li title="Baños"><app-icon name="bath" /> {{ p.bathrooms }}</li>
          }
          @if (p.garages > 0) {
            <li title="Cocheras"><app-icon name="car" /> {{ p.garages }}</li>
          }
          @if (p.area !== null) {
            <li title="Superficie total"><app-icon name="area" /> {{ area() }}</li>
          }
        </ul>

        <div class="card__footer">
          <div>
            <strong class="card__price">{{ price() }}</strong>
            @if (p.acceptsExchange) {
              <span class="card__exchange"><app-icon name="swap" /> Acepta permuta</span>
            }
            @if (p.sold && p.soldAt) {
              <span class="card__exchange">{{ p.soldAt }}</span>
            }
          </div>
          @if (!p.sold) {
            <a class="btn btn--wa btn--sm" [href]="whatsapp()" target="_blank" rel="noopener" aria-label="Consultar por WhatsApp">
              <app-icon name="whatsapp" /> Consultar
            </a>
          }
        </div>
      </div>
    </article>
  `,
})
export class PropertyCard {
  readonly property = input.required<Property>();
  private readonly router = inject(Router);

  protected readonly photos = computed(() => galleryOf(this.property()));
  protected openDetail(): void {
    this.router.navigate(['/propiedad', this.property().id]);
  }

  protected readonly icon = computed(() => TYPE_ICONS[this.property().type]);
  protected readonly typeLabel = computed(() => TYPE_LABELS[this.property().type]);
  protected readonly operationLabel = computed(() => OPERATION_LABELS[this.property().operation]);
  protected readonly price = computed(() => formatPrice(this.property()));
  protected readonly area = computed(() => formatArea(this.property().area));
  protected readonly whatsapp = computed(() => propertyWaLink(this.property()));
}
