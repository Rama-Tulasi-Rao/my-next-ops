import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FeatureItem } from '../../../models/content.models';

@Component({
  selector: 'app-feature-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="fcard" [class.fcard--navy]="theme === 'navy'">
      <span class="fcard__icon">
        <app-icon [name]="item.icon" [size]="24"></app-icon>
      </span>
      <h3 class="fcard__title">{{ item.title }}</h3>
      <p class="fcard__text">{{ item.text }}</p>
    </article>
  `,
  styles: [
    `
      .fcard {
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
        padding: 2rem 1.75rem;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
        transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease),
          border-color var(--dur) var(--ease);
      }
      .fcard:hover {
        transform: translateY(-6px);
        box-shadow: var(--shadow-lg);
        border-color: transparent;
      }
      .fcard__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        border-radius: var(--radius-md);
        color: var(--gold-600);
        background: linear-gradient(160deg, #fbf3df 0%, #f3e6c4 100%);
        box-shadow: inset 0 0 0 1px rgba(199, 154, 62, 0.28);
      }
      .fcard__title { margin: 0; font-size: 1.18rem; }
      .fcard__text { margin: 0; color: var(--text-muted); font-size: 0.975rem; line-height: 1.6; }

      .fcard--navy {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(255, 255, 255, 0.10);
        box-shadow: none;
      }
      .fcard--navy:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.2);
        box-shadow: var(--shadow-lg);
      }
      .fcard--navy .fcard__title { color: #fff; }
      .fcard--navy .fcard__text { color: rgba(234, 240, 255, 0.75); }
      .fcard--navy .fcard__icon {
        color: var(--gold-400);
        background: rgba(199, 154, 62, 0.14);
        box-shadow: inset 0 0 0 1px rgba(199, 154, 62, 0.35);
      }
    `,
  ],
})
export class FeatureCardComponent {
  @Input() item!: FeatureItem;
  @Input() theme: 'light' | 'navy' = 'light';
}
