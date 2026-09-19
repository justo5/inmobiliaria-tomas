import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../core/site.config';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-map-page',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './map.html',
})
export class MapPage {
  protected readonly site = SITE;

  private readonly delta = 0.01;
  private readonly bbox = [
    SITE.map.lng - this.delta,
    SITE.map.lat - this.delta,
    SITE.map.lng + this.delta,
    SITE.map.lat + this.delta,
  ].join('%2C');

  /** Embed de OpenStreetMap: no requiere API key. */
  protected readonly embedUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://www.openstreetmap.org/export/embed.html?bbox=${this.bbox}&layer=mapnik&marker=${SITE.map.lat}%2C${SITE.map.lng}`,
  );
  protected readonly directionsUrl = `https://www.google.com/maps/search/?api=1&query=${SITE.map.lat},${SITE.map.lng}`;
}
