import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { Faq } from '../../../models/content.models';

@Component({
  selector: 'app-faq-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="faq">
      <div class="faq__item" *ngFor="let f of faqs; let i = index" [class.is-open]="open[i]" appReveal [revealDelay]="i * 50">
        <h3 class="faq__q">
          <button
            type="button"
            class="faq__btn"
            [attr.aria-expanded]="open[i]"
            [attr.aria-controls]="'faq-panel-' + i"
            [id]="'faq-btn-' + i"
            (click)="toggle(i)"
          >
            <span>{{ f.question }}</span>
            <span class="faq__icon"><app-icon name="plus" [size]="20"></app-icon></span>
          </button>
        </h3>
        <div
          class="faq__panel"
          [id]="'faq-panel-' + i"
          role="region"
          [attr.aria-labelledby]="'faq-btn-' + i"
          [attr.aria-hidden]="!open[i]"
        >
          <div class="faq__panel-inner">
            <p>{{ f.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .faq { display: flex; flex-direction: column; gap: 0.85rem; }
      .faq__item {
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xs);
        transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
      }
      .faq__item.is-open { border-color: var(--gold-300); box-shadow: var(--shadow-sm); }
      .faq__q { margin: 0; }
      .faq__btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.25rem;
        padding: 1.35rem 1.5rem;
        background: none;
        border: none;
        cursor: pointer;
        text-align: left;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 1.08rem;
        color: var(--navy-800);
      }
      .faq__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        flex: none;
        border-radius: 50%;
        color: var(--gold-600);
        background: var(--navy-50);
        transition: transform var(--dur) var(--ease), background var(--dur) var(--ease);
      }
      .is-open .faq__icon { transform: rotate(135deg); background: #fbf3df; }
      .faq__panel {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows var(--dur-slow) var(--ease);
      }
      .is-open .faq__panel { grid-template-rows: 1fr; }
      .faq__panel-inner { overflow: hidden; }
      .faq__panel-inner p {
        margin: 0;
        padding: 0 1.5rem 1.5rem;
        color: var(--text-muted);
        line-height: 1.65;
      }
      @media (prefers-reduced-motion: reduce) {
        .faq__panel { transition: none; }
      }
    `,
  ],
})
export class FaqAccordionComponent implements OnInit {
  @Input() faqs: Faq[] = [];
  @Input() openFirst = false;
  open: boolean[] = [];

  ngOnInit(): void {
    this.open = this.faqs.map((_, i) => this.openFirst && i === 0);
  }

  toggle(i: number): void {
    this.open[i] = !this.open[i];
  }
}
