import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="logo" [class.logo--dark]="theme === 'dark'" aria-label="My Next Ops">
      <svg class="logo__mark" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" focusable="false">
        <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="var(--navy-700)" />
        <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="url(#lg-sheen)" opacity="0.6" />
        <path d="M9 24.5 L18 15.5 L24 21.5" fill="none" stroke="#FFFFFF" stroke-width="2.4"
          stroke-linecap="round" stroke-linejoin="round" opacity="0.85" />
        <path d="M16 28 L25 19 L31 25" fill="none" stroke="var(--gold-400)" stroke-width="2.8"
          stroke-linecap="round" stroke-linejoin="round" />
        <defs>
          <linearGradient id="lg-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#28407a" />
            <stop offset="1" stop-color="#0a1428" />
          </linearGradient>
        </defs>
      </svg>
      <span class="logo__word" *ngIf="variant === 'full'">
        My<span class="logo__next">Next</span>Ops
      </span>
    </span>
  `,
  styles: [
    `
      .logo { display: inline-flex; align-items: center; gap: 0.6rem; }
      .logo__mark { flex: none; border-radius: 11px; box-shadow: var(--shadow-sm); }
      .logo__word {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.32rem;
        letter-spacing: -0.01em;
        color: var(--navy-900);
        line-height: 1;
      }
      .logo__next { color: var(--gold-600); margin: 0 0.12em; }
      .logo--dark .logo__word { color: #fff; }
      .logo--dark .logo__next { color: var(--gold-400); }
    `,
  ],
})
export class LogoComponent {
  @Input() variant: 'full' | 'mark' = 'full';
  @Input() theme: 'light' | 'dark' = 'light';
}
