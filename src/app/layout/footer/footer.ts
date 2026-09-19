import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { waLink } from '../../core/whatsapp';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
  protected readonly salesLink = waLink(SITE.whatsapp.ventas, 'Hola! Quisiera consultar por una venta.');
  protected readonly rentalsLink = waLink(SITE.whatsapp.alquileres, 'Hola! Quisiera consultar por un alquiler.');
}
