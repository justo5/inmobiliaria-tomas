import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TYPE_LABELS, PropertyType } from '../../core/property.model';
import { SITE } from '../../core/site.config';
import { waLink } from '../../core/whatsapp';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-valuation',
  imports: [ReactiveFormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './valuation.html',
})
export class Valuation {
  protected readonly typeOptions = (Object.keys(TYPE_LABELS) as PropertyType[]).map((value) => ({ value, label: TYPE_LABELS[value] }));
  protected readonly sent = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    type: ['casa', Validators.required],
    address: ['', Validators.required],
    area: [''],
    notes: [''],
  });

  protected invalid(control: 'name' | 'phone' | 'address'): boolean {
    const c = this.form.controls[control];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const text = [
      'Hola! Quisiera pedir una tasación.',
      `Nombre: ${v.name}`,
      `Teléfono: ${v.phone}`,
      `Tipo: ${TYPE_LABELS[v.type as PropertyType]}`,
      `Dirección: ${v.address}`,
      v.area && `Superficie: ${v.area} m²`,
      v.notes && `Comentarios: ${v.notes}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(waLink(SITE.whatsapp.ventas, text), '_blank', 'noopener');
    this.sent.set(true);
    this.form.reset({ type: 'casa' });
  }
}
