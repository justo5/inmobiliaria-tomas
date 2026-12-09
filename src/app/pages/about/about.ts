import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/site.config';
import { fillStory, STORY } from '../../data/story';
import { Icon, IconName } from '../../shared/icon/icon';
import { Reveal } from '../../shared/motion/reveal';

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
})
export class About {
  protected readonly site = SITE;
  protected readonly story = STORY;
  protected readonly storyParagraphs = STORY.paragraphs.map((p) => fillStory(p, SITE));

  protected readonly values: { icon: IconName; title: string; text: string }[] = [
    { icon: 'shield', title: 'Honestidad', text: 'Información clara y transparente en cada etapa, sin letra chica.' },
    { icon: 'users', title: 'Trato personalizado', text: 'Cada cliente es único: escuchamos lo que necesitás antes de proponer.' },
    { icon: 'chart', title: 'Criterio profesional', text: 'Valuaciones y estrategias basadas en datos reales del mercado.' },
  ];
}
