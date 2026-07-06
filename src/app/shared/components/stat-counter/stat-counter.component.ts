import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Metric } from '../../../models/content.models';

@Component({
  selector: 'app-stat-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat" [class.stat--light]="theme === 'navy'">
      <div class="stat__num tabular">
        <ng-container *ngIf="metric.display; else counter">{{ metric.display }}</ng-container>
        <ng-template #counter>
          <span
            [countUp]="metric.value"
            [prefix]="metric.prefix || ''"
            [suffix]="metric.suffix || ''"
            [decimals]="metric.decimals || 0"
            >0</span
          >
        </ng-template>
      </div>
      <div class="stat__label">{{ metric.label }}</div>
    </div>
  `,
  styles: [
    `
      .stat { display: flex; flex-direction: column; gap: 0.65rem; }
      .stat__num {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: var(--fs-stat);
        line-height: 1;
        color: var(--navy-800);
        letter-spacing: -0.02em;
        position: relative;
        padding-bottom: 0.75rem;
      }
      .stat__num::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 42px;
        height: 3px;
        border-radius: 3px;
        background: var(--gold-500);
      }
      .stat__label {
        font-size: 0.95rem;
        color: var(--text-muted);
        max-width: 15rem;
        line-height: 1.45;
      }
      .stat--light .stat__num { color: #fff; }
      .stat--light .stat__label { color: rgba(234, 240, 255, 0.72); }
    `,
  ],
})
export class StatCounterComponent {
  @Input() metric!: Metric;
  @Input() theme: 'light' | 'navy' = 'light';
}
