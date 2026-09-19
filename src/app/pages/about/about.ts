import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { Icon, IconName } from '../../shared/icon/icon';

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
})
export class About {
  protected readonly site = SITE;

  protected readonly values: { icon: IconName; title: string; text: string }[] = [
    { icon: 'shield', title: 'Honestidad', text: 'Información clara y transparente en cada etapa, sin letra chica.' },
    { icon: 'users', title: 'Trato personalizado', text: 'Cada cliente es único: escuchamos lo que necesitás antes de proponer.' },
    { icon: 'chart', title: 'Criterio profesional', text: 'Valuaciones y estrategias basadas en datos reales del mercado.' },
  ];
}
