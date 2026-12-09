import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyService } from '../../core/property.service';
import { TYPE_ICONS, TYPE_LABELS, PropertyType } from '../../core/property.model';
import { SITE } from '../../core/site.config';
import { Icon, IconName } from '../../shared/icon/icon';
import { PropertyCard } from '../../shared/property-card/property-card';
import { SearchBox } from '../../shared/search-box/search-box';
import { SearchRequest } from '../../shared/search-request/search-request';
import { Parallax } from '../../shared/motion/parallax';
import { Reveal } from '../../shared/motion/reveal';
import { fillStory, STORY } from '../../data/story';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, PropertyCard, SearchBox, SearchRequest, Parallax, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  private readonly properties = inject(PropertyService);

  protected readonly site = SITE;
  protected readonly story = STORY;
  protected readonly storyTeaser = fillStory(STORY.teaser, SITE);
  protected readonly featured = this.properties.featured;
  protected readonly sold = this.properties.sold;
  protected readonly available = this.properties.available;

  protected readonly pillars: { icon: IconName; title: string; text: string }[] = [
    { icon: 'chart', title: 'Tasaciones', text: 'Valuaciones realizadas en el lugar por profesionales matriculados, con criterios de mercado actuales.' },
    { icon: 'briefcase', title: 'Servicios y consultoría', text: 'Te acompañamos en cada paso de la operación: documentación, negociación y escrituración.' },
    { icon: 'layers', title: 'Desarrollos', text: 'Comercializamos emprendimientos y loteos con un plan de ventas pensado para cada proyecto.' },
    { icon: 'key', title: 'Administración de alquileres', text: 'Nos ocupamos de contratos, cobros y mantenimiento para que alquilar sea simple y seguro.' },
  ];

  protected readonly categories = (Object.keys(TYPE_LABELS) as PropertyType[]).map((type) => ({
    type,
    label: type === 'local' ? 'Locales comerciales' : `${TYPE_LABELS[type]}s`,
    icon: TYPE_ICONS[type],
  }));

  protected readonly yearsActive = new Date().getFullYear() - SITE.foundedYear;
}
