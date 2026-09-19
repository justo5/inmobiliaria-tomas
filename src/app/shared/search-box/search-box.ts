import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PRICE_RANGES, TYPE_LABELS, OPERATION_LABELS, PropertyType } from '../../core/property.model';
import { PropertyService } from '../../core/property.service';
import { Icon } from '../icon/icon';

type Scope = 'venta' | 'alquiler' | null;

@Component({
  selector: 'app-search-box',
  imports: [FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search-box.html',
})
export class SearchBox {
  private readonly router = inject(Router);
  protected readonly cities = inject(PropertyService).cities;

  /** Fija la operación (páginas Ventas / Alquileres). Sin valor, el usuario elige. */
  readonly scope = input<Scope>(null);
  readonly initial = input<Partial<Record<'operacion' | 'tipo' | 'dormitorios' | 'precio' | 'ciudad', string>>>({});

  protected readonly operacion = linkedSignal(() => this.initial().operacion ?? (this.scope() === 'alquiler' ? '' : 'venta'));
  protected readonly tipo = linkedSignal(() => this.initial().tipo ?? '');
  protected readonly dormitorios = linkedSignal(() => this.initial().dormitorios ?? '');
  protected readonly precio = linkedSignal(() => this.initial().precio ?? '');
  protected readonly ciudad = linkedSignal(() => this.initial().ciudad ?? '');

  protected readonly operationOptions = computed(() => {
    switch (this.scope()) {
      case 'venta':
        return [];
      case 'alquiler':
        return [
          { value: '', label: 'Todos' },
          { value: 'alquiler', label: OPERATION_LABELS.alquiler },
          { value: 'temporario', label: OPERATION_LABELS.temporario },
        ];
      default:
        return (['venta', 'alquiler', 'temporario'] as const).map((value) => ({ value, label: OPERATION_LABELS[value] }));
    }
  });

  protected readonly typeOptions = (Object.keys(TYPE_LABELS) as PropertyType[]).map((value) => ({ value, label: TYPE_LABELS[value] }));
  protected readonly bedroomOptions = [
    { value: '0', label: 'Monoambiente' },
    ...[1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: `${n} dormitorio${n > 1 ? 's' : ''}` })),
    { value: '7', label: '7 o más' },
  ];
  protected readonly priceOptions = PRICE_RANGES;

  protected submit(): void {
    const operacion = this.operacion();
    const isRental = this.scope() === 'alquiler' || operacion === 'alquiler' || operacion === 'temporario';
    const queryParams = Object.fromEntries(
      Object.entries({
        operacion: isRental ? operacion : '',
        tipo: this.tipo(),
        dormitorios: this.dormitorios(),
        precio: this.precio(),
        ciudad: this.ciudad(),
      }).filter(([, value]) => value !== ''),
    );
    this.router.navigate([isRental ? '/alquileres' : '/ventas'], { queryParams });
  }
}
