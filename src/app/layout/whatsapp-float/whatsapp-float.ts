import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SITE } from '../../core/site.config';
import { waLink } from '../../core/whatsapp';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-whatsapp-float',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wa-float">
      @if (open()) {
        <div class="wa-float__panel">
          <p>¿En qué te podemos ayudar?</p>
          <a [href]="salesLink" target="_blank" rel="noopener"><app-icon name="whatsapp" /> Ventas</a>
          <a [href]="rentalsLink" target="_blank" rel="noopener"><app-icon name="whatsapp" /> Alquileres</a>
        </div>
      }
      <button type="button" class="wa-float__btn" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Contactar por WhatsApp">
        <app-icon [name]="open() ? 'close' : 'whatsapp'" />
      </button>
    </div>
  `,
})
export class WhatsappFloat {
  protected readonly open = signal(false);
  protected readonly salesLink = waLink(SITE.whatsapp.ventas, 'Hola! Quisiera consultar por una venta.');
  protected readonly rentalsLink = waLink(SITE.whatsapp.alquileres, 'Hola! Quisiera consultar por un alquiler.');
}
