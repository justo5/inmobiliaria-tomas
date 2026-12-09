import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowRight,
  lucideBath,
  lucideBedDouble,
  lucideBriefcase,
  lucideBuilding2,
  lucideCar,
  lucideChartLine,
  lucideCheck,
  lucideHouse,
  lucideKeyRound,
  lucideLandPlot,
  lucideLayers,
  lucideMail,
  lucideMapPin,
  lucideMenu,
  lucidePhone,
  lucideRepeat,
  lucideScan,
  lucideSearch,
  lucideShieldCheck,
  lucideStore,
  lucideUsers,
  lucideWheat,
  lucideX,
} from '@ng-icons/lucide';
import { simpleFacebook, simpleInstagram, simpleWhatsapp, simpleYoutube } from '@ng-icons/simple-icons';

/**
 * Íconos del sitio con el mismo sistema que usa Spartan UI: `NgIcon` de @ng-icons/core,
 * con el set Lucide para la interfaz y Simple Icons para los logos de marcas (redes y WhatsApp).
 *
 * Para cambiar un ícono, cambiá a qué ícono apunta su nombre en ICONS. Para sumar uno nuevo,
 * importalo de '@ng-icons/lucide' (catálogo: https://lucide.dev/icons) o de
 * '@ng-icons/simple-icons' (https://simpleicons.org) y agregalo a ICONS.
 */
const ICONS = {
  bed: lucideBedDouble,
  bath: lucideBath,
  car: lucideCar,
  area: lucideScan,
  phone: lucidePhone,
  mail: lucideMail,
  pin: lucideMapPin,
  menu: lucideMenu,
  close: lucideX,
  home: lucideHouse,
  building: lucideBuilding2,
  lot: lucideLandPlot,
  field: lucideWheat,
  store: lucideStore,
  chart: lucideChartLine,
  briefcase: lucideBriefcase,
  layers: lucideLayers,
  key: lucideKeyRound,
  check: lucideCheck,
  arrow: lucideArrowRight,
  search: lucideSearch,
  shield: lucideShieldCheck,
  users: lucideUsers,
  swap: lucideRepeat,
  whatsapp: simpleWhatsapp,
  facebook: simpleFacebook,
  instagram: simpleInstagram,
  youtube: simpleYoutube,
} as const;

export type IconName = keyof typeof ICONS;

@Component({
  selector: 'app-icon',
  imports: [NgIcon],
  providers: [provideIcons(ICONS)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'icon' },
  template: `<ng-icon [name]="name()" size="100%" [strokeWidth]="strokeWidth()" />`,
})
export class Icon {
  readonly name = input.required<IconName>();
  /** Grosor del trazo de los íconos Lucide (los logos de marca son rellenos y lo ignoran). */
  readonly stroke = input<number | null>(null);
  protected readonly strokeWidth = computed(() => this.stroke() ?? 1.8);
}
