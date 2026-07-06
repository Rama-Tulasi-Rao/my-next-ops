import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

interface Badge {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-security-badges',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sec" [class.sec--navy]="theme === 'navy'">
      <ul class="sec__badges">
        <li class="sec__badge" *ngFor="let b of badges">
          <app-icon [name]="b.icon" [size]="20"></app-icon>
          <span>{{ b.label }}</span>
        </li>
      </ul>
    </div>
  `,
  styles: [
    `
      .sec__badges {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem 1rem;
      }
      .sec__badge {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.7rem 1.1rem;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 0.92rem;
        color: var(--navy-700);
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius-pill);
        box-shadow: var(--shadow-xs);
      }
      .sec__badge app-icon { color: var(--gold-600); }
      .sec--navy .sec__badge {
        color: #fff;
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.14);
        box-shadow: none;
      }
      .sec--navy .sec__badge app-icon { color: var(--gold-400); }
    `,
  ],
})
export class SecurityBadgesComponent {
  @Input() theme: 'light' | 'navy' = 'light';
  @Input() badges: Badge[] = [
    { icon: 'shield-check', label: 'GDPR-aligned data handling' },
    { icon: 'lock', label: 'ISO 27001-aligned controls' },
    { icon: 'doc', label: 'Signed NDAs before any data' },
    { icon: 'check-circle', label: 'You own all IP & work product' },
    { icon: 'focus', label: 'Role-based access & audit logs' },
  ];
}
