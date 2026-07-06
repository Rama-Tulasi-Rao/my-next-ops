import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { REGIONS } from '../../../data/site.data';
import { SERVICES } from '../../../data/services.data';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
})
export class ContactFormComponent {
  readonly regions = REGIONS;
  readonly services = SERVICES.map((s) => s.title);
  state: FormState = 'idle';

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[+()\-\s0-9]{7,}$/)]],
    country: ['', [Validators.required]],
    service: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor(
    private fb: FormBuilder,
    private contact: ContactService,
    private cdr: ChangeDetectorRef,
  ) {}

  invalid(control: string): boolean {
    const c = this.form.get(control);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.state = 'submitting';
    this.contact.submit(this.form.getRawValue() as any).subscribe({
      next: (res) => {
        this.state = res.ok ? 'success' : 'error';
        if (res.ok) this.form.reset();
        this.cdr.markForCheck();
      },
      error: () => {
        this.state = 'error';
        this.cdr.markForCheck();
      },
    });
  }

  reset(): void {
    this.state = 'idle';
  }
}
