import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../core/site.config';
import { waLink } from '../../core/whatsapp';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly site = SITE;
  protected readonly sent = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    topic: ['ventas'],
    message: ['', Validators.required],
  });

  protected invalid(control: 'name' | 'phone' | 'message'): boolean {
    const c = this.form.controls[control];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const number = v.topic === 'alquileres' ? SITE.whatsapp.alquileres : SITE.whatsapp.ventas;
    window.open(waLink(number, `Hola! Soy ${v.name} (${v.phone}).\n${v.message}`), '_blank', 'noopener');
    this.sent.set(true);
    this.form.reset({ topic: 'ventas' });
  }
}
