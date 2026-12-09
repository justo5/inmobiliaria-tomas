import { afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * Carrusel de fotos con flechas y deslizamiento táctil.
 * El deslizamiento es scroll horizontal nativo con scroll-snap: fluido en el celular y sin librerías.
 * Ocupa todo el contenedor padre (que tiene que tener position: relative y un alto definido).
 */
@Component({
  selector: 'app-gallery',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'gallery' },
  template: `
    <div class="gallery__track" #track (scroll)="onScroll()" tabindex="0" [attr.aria-label]="'Fotos de ' + alt()" (keydown)="onKey($event)" (click)="open.emit(index())" [class.gallery__track--link]="linked()">
      @for (photo of photos(); track $index; let i = $index) {
        <img
          class="gallery__slide"
          [src]="photo"
          [alt]="alt() + ' - foto ' + (i + 1)"
          [attr.loading]="i === 0 && eager() ? 'eager' : 'lazy'"
          decoding="async"
          draggable="false"
        />
      }
    </div>
    @if (photos().length > 1) {
      <button type="button" class="gallery__nav gallery__nav--prev" aria-label="Foto anterior" (click)="step(-1, $event)">
        <app-icon name="arrow" />
      </button>
      <button type="button" class="gallery__nav gallery__nav--next" aria-label="Foto siguiente" (click)="step(1, $event)">
        <app-icon name="arrow" />
      </button>
      <span class="gallery__counter" aria-live="polite">{{ index() + 1 }} / {{ photos().length }}</span>
    }
  `,
})
export class Gallery {
  readonly photos = input.required<string[]>();
  readonly alt = input('');
  /** Carga la primera foto sin lazy (para la galería principal del detalle). */
  readonly eager = input(false);
  /** Si es true, las fotos se muestran como clickeables (el padre maneja "open"). */
  readonly linked = input(false);
  readonly indexChange = output<number>();
  /** Click/tap sobre la foto (un deslizamiento no lo dispara). */
  readonly open = output<number>();

  protected readonly index = signal(0);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    // Al cambiar de propiedad (mismo componente, otras fotos) vuelve a la primera.
    afterRenderEffect(() => {
      this.photos();
      this.track().nativeElement.scrollLeft = 0;
      this.index.set(0);
    });
  }

  goTo(i: number, smooth = true): void {
    const el = this.track().nativeElement;
    const total = this.photos().length;
    const target = ((i % total) + total) % total;
    el.scrollTo({ left: target * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  }

  protected step(dir: number, event: Event): void {
    // Dentro de una tarjeta, que la flecha no dispare el enlace a la propiedad.
    event.preventDefault();
    event.stopPropagation();
    this.goTo(this.index() + dir);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      this.goTo(this.index() + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }

  protected onScroll(): void {
    const el = this.track().nativeElement;
    const i = Math.round(el.scrollLeft / Math.max(el.clientWidth, 1));
    if (i !== this.index()) {
      this.index.set(i);
      this.indexChange.emit(i);
    }
  }
}
