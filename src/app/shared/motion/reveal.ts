import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/** Un único IntersectionObserver para todo el sitio. */
let observer: IntersectionObserver | null = null;

function sharedObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.add('is-visible');
          observer!.unobserve(el);
          // Al terminar, se saca la clase para que el elemento recupere sus transiciones de hover.
          const done = (e: TransitionEvent) => {
            if (e.target !== el || e.propertyName !== 'opacity') return;
            el.classList.remove('reveal', 'is-visible');
            el.removeEventListener('transitionend', done);
          };
          el.addEventListener('transitionend', done);
        }
      }
    },
    // Se dispara un poco antes de que el elemento entre del todo, para que no se vea "vacío".
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  return observer;
}

/**
 * Revela el elemento con fade + desplazamiento suave cuando entra en pantalla al hacer scroll.
 *
 *   <header appReveal>…</header>
 *   <article appReveal="left" [revealDelay]="i * 90">…</article>
 *
 * Variantes: up (por defecto), left, right, zoom, fade.
 * Sin JavaScript o con "reducir movimiento" activado el contenido se ve igual, sin animación.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[attr.data-reveal]': "appReveal() || 'up'",
    // Escalonado con tope, para que una grilla larga no tarde de más.
    '[style.--reveal-delay]': "revealDelay() ? Math.min(revealDelay(), 480) + 'ms' : null",
  },
})
export class Reveal {
  readonly appReveal = input<'' | 'up' | 'left' | 'right' | 'zoom' | 'fade'>('');
  /** Retraso en milisegundos (para escalonar elementos de una grilla). */
  readonly revealDelay = input(0);
  protected readonly Math = Math;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.classList.add('is-visible');
        return;
      }
      sharedObserver().observe(el);
    });

    inject(DestroyRef).onDestroy(() => observer?.unobserve(el));
  }
}
