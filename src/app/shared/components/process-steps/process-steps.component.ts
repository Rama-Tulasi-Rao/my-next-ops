import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ProcessStep } from '../../../models/content.models';

@Component({
  selector: 'app-process-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="steps" [class.steps--navy]="theme === 'navy'">
      <li class="step" *ngFor="let s of steps; let i = index" appReveal [revealDelay]="i * 90">
        <div class="step__marker">
          <span class="step__num">{{ s.step }}</span>
        </div>
        <h3 class="step__title">{{ s.title }}</h3>
        <p class="step__text">{{ s.text }}</p>
      </li>
    </ol>
  `,
  styles: [
    `
      .steps {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 2.5rem;
        grid-template-columns: 1fr;
      }
      @media (min-width: 768px) {
        .steps { grid-template-columns: repeat(2, 1fr); gap: 3rem 2.5rem; }
      }
      @media (min-width: 992px) {
        .steps { grid-template-columns: repeat(4, 1fr); gap: 2rem; }
      }
      .step { position: relative; display: flex; flex-direction: column; gap: 0.7rem; }
      .step__marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 60px;
        height: 60px;
        border-radius: var(--radius-md);
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        margin-bottom: 0.4rem;
      }
      .step__num {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.3rem;
        color: var(--gold-600);
      }
      /* connecting hairline on desktop */
      @media (min-width: 992px) {
        .step:not(:last-child) .step__marker::after {
          content: '';
          position: absolute;
          top: 30px;
          left: 60px;
          width: calc(100% - 60px);
          height: 1px;
          background: linear-gradient(90deg, var(--line), transparent);
        }
      }
      .step__title { margin: 0; font-size: 1.15rem; }
      .step__text { margin: 0; color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; }

      .steps--navy .step__marker { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.14); box-shadow: none; }
      .steps--navy .step__num { color: var(--gold-400); }
      .steps--navy .step__title { color: #fff; }
      .steps--navy .step__text { color: rgba(234,240,255,0.72); }
      .steps--navy .step:not(:last-child) .step__marker::after { background: linear-gradient(90deg, rgba(255,255,255,0.18), transparent); }
    `,
  ],
})
export class ProcessStepsComponent {
  @Input() steps: ProcessStep[] = [];
  @Input() theme: 'light' | 'navy' = 'light';
}
