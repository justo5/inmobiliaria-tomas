import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PropertyType, TYPE_LABELS } from '../../core/property.model';
import { SITE } from '../../core/site.config';
import { waLink } from '../../core/whatsapp';
import { Icon } from '../icon/icon';
import { Parallax } from '../motion/parallax';
import { Reveal } from '../motion/reveal';

/**
 * Sección "Dejanos tu búsqueda": arma un mensaje con los datos del formulario
 * y abre WhatsApp (wa.me) dirigido a SITE.whatsapp.busquedas.
 */
@Component({
  selector: 'app-search-request',
  imports: [ReactiveFormsModule, Icon, Reveal, Parallax],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search-request.html',
})
export class SearchRequest {
  protected readonly typeOptions = (Object.keys(TYPE_LABELS) as PropertyType[]).map((value) => ({ value, label: TYPE_LABELS[value] }));
  protected readonly sent = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    operation: ['compra' as 'compra' | 'alquiler'],
    zone: [''],
    budget: [''],
    comments: [''],
  });

  protected invalid(control: 'name' | 'type'): boolean {
    const c = this.form.controls[control];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const type = TYPE_LABELS[v.type as PropertyType] ?? v.type;
    const lines = [
      `Hola! Soy ${v.name.trim()} y les dejo mi búsqueda:`,
      `• Tipo de propiedad: ${type}`,
      `• Operación: ${v.operation === 'compra' ? 'Compra' : 'Alquiler'}`,
      v.zone.trim() && `• Zona: ${v.zone.trim()}`,
      v.budget.trim() && `• Presupuesto: ${v.budget.trim()}`,
      v.comments.trim() && `• Comentarios: ${v.comments.trim()}`,
    ].filter(Boolean);

    window.open(waLink(SITE.whatsapp.busquedas, lines.join('\n')), '_blank', 'noopener');
    this.sent.set(true);
    this.form.reset();
  }
}
