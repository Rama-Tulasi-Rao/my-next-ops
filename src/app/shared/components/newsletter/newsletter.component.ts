import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="news">
      <div class="news__grid">
        <div class="news__copy">
          <span class="eyebrow">The Ops Brief</span>
          <h2 class="news__title">Run leaner, one email at a time</h2>
          <p class="news__text">
            A short, practical note twice a month on building offshore teams — what to hand off first,
            how to keep quality high, real cost breakdowns, and the mistakes worth skipping. No fluff,
            unsubscribe anytime.
          </p>
        </div>
        <form class="news__form" (ngSubmit)="submit()" novalidate>
          <div class="news__field">
            <label class="visually-hidden" for="news-email">Work email</label>
            <input
              id="news-email"
              type="email"
              placeholder="you@company.com"
              [formControl]="email"
              autocomplete="email"
              [attr.aria-invalid]="email.invalid && email.touched"
            />
            <button type="submit" class="btn-mno btn-gold">
              Subscribe
              <app-icon name="arrow-right" [size]="18"></app-icon>
            </button>
          </div>
          <p class="news__hint" *ngIf="email.invalid && email.touched && !done">
            Please enter a valid email address.
          </p>
          <p class="news__ok" *ngIf="done">
            <app-icon name="check-circle" [size]="18"></app-icon>
            You’re in. Look out for the next issue.
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
      .news {
        position: relative;
        overflow: hidden;
        padding: clamp(2.25rem, 5vw, 3.5rem);
        border-radius: var(--radius-xl);
        background: var(--grad-band);
        color: var(--on-brand);
        box-shadow: var(--shadow-lg);
      }
      .news__grid {
        position: relative;
        display: grid;
        gap: 2rem;
        align-items: center;
      }
      @media (min-width: 900px) {
        .news__grid { grid-template-columns: 1.1fr 1fr; gap: 3rem; }
      }
      .news__title { margin: 0.75rem 0 0.75rem; color: #fff; font-size: var(--fs-h2); }
      .news__text { margin: 0; color: rgba(234, 240, 255, 0.78); font-size: 0.98rem; }
      .news__form { display: flex; flex-direction: column; gap: 0.6rem; }
      .news__field { display: flex; flex-wrap: wrap; gap: 0.6rem; }
      .news__field input {
        flex: 1 1 220px;
        min-width: 0;
        padding: 0.95rem 1.1rem;
        font-size: 1rem;
        color: #fff;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: var(--radius-pill);
        transition: border-color var(--dur) var(--ease), background var(--dur) var(--ease);
      }
      .news__field input::placeholder { color: rgba(234, 240, 255, 0.5); }
      .news__field input:focus {
        outline: none;
        border-color: var(--gold-400);
        background: rgba(255, 255, 255, 0.1);
      }
      .news__hint { margin: 0; font-size: 0.85rem; color: #f0b9ac; }
      .news__ok {
        margin: 0;
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.92rem;
        color: var(--gold-300);
      }
    `,
  ],
})
export class NewsletterComponent {
  email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });
  done = false;

  submit(): void {
    if (this.email.invalid) {
      this.email.markAsTouched();
      return;
    }
    // Placeholder: wire to your ESP / Apps Script endpoint when ready.
    this.done = true;
    this.email.reset();
    this.email.markAsUntouched();
  }
}
