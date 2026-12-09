import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Parallax suave: desplaza el elemento (normalmente la imagen de fondo de una sección)
 * más lento que el scroll. Todas las instancias comparten un solo listener de scroll
 * con requestAnimationFrame, y solo se mueve lo que está en pantalla.
 *
 *   <img class="hero__bg" appParallax [parallaxSpeed]="0.25" src="…" />
 *
 * El elemento tiene que ser más alto que su contenedor (ver .parallax-bg en los estilos)
 * para que no aparezcan bordes al moverse. Con "reducir movimiento" queda fijo.
 */
@Directive({ selector: '[appParallax]' })
export class Parallax {
  /** Fracción del scroll que se desplaza el elemento (0 = fijo, 0.3 = bastante). */
  readonly parallaxSpeed = input(0.2);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const item = { el, speed: () => this.parallaxSpeed() };

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      register(item);
    });
    inject(DestroyRef).onDestroy(() => unregister(item));
  }
}

interface Item {
  el: HTMLElement;
  speed: () => number;
}

const items = new Set<Item>();
let ticking = false;

function update(): void {
  ticking = false;
  const vh = window.innerHeight;
  for (const { el, speed } of items) {
    const box = (el.parentElement ?? el).getBoundingClientRect();
    if (box.bottom < 0 || box.top > vh) continue;
    // 0 cuando el centro del contenedor está en el centro de la pantalla.
    const offset = (box.top + box.height / 2 - vh / 2) * -speed();
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
}

function onScroll(): void {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

function register(item: Item): void {
  if (!items.size) {
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
  }
  items.add(item);
  onScroll();
}

function unregister(item: Item): void {
  items.delete(item);
  if (!items.size) {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
  }
}
