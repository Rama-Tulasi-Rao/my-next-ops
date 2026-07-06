import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sh" [class.sh--center]="align === 'center'" [class.sh--narrow]="narrow">
      <span class="eyebrow" [class.eyebrow--center]="align === 'center'" *ngIf="eyebrow">{{ eyebrow }}</span>
      <h2 class="sh__title" *ngIf="title">
        {{ title }}<span class="sh__accent" *ngIf="accent"> {{ accent }}</span>
      </h2>
      <p class="sh__text lead" *ngIf="text">{{ text }}</p>
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .sh {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        max-width: 640px;
      }
      .sh--narrow { max-width: 560px; }
      .sh--center {
        max-width: 720px;
        margin-inline: auto;
        text-align: center;
        align-items: center;
      }
      .sh__title { margin: 0; }
      .sh__accent { color: var(--gold-600); }
      .sh__text { margin: 0; }
    `,
  ],
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() accent = '';
  @Input() text = '';
  @Input() align: 'left' | 'center' = 'left';
  @Input() narrow = false;
}
