import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  Inject,
} from '@angular/core';
import { COMPANY } from '../../../data/site.data';

@Component({
  selector: 'app-floating-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fab">
      <button
        type="button"
        class="fab__btn fab__btn--top"
        [class.is-visible]="showTop"
        (click)="scrollTop()"
        aria-label="Back to top"
      >
        <app-icon name="arrow-up" [size]="22"></app-icon>
      </button>

      <a class="fab__btn fab__btn--call" routerLink="/contact" aria-label="Book a strategy call">
        <app-icon name="phone" [size]="22"></app-icon>
        <span class="fab__tip">Book a call</span>
      </a>

      <a
        class="fab__btn fab__btn--wa"
        [href]="waLink"
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
      >
        <app-icon name="whatsapp" [size]="26"></app-icon>
        <span class="fab__tip">WhatsApp us</span>
      </a>
    </div>
  `,
  styles: [
    `
      .fab {
        position: fixed;
        right: clamp(1rem, 3vw, 1.75rem);
        bottom: clamp(1rem, 3vw, 1.75rem);
        z-index: var(--z-float);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
      }
      .fab__btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        color: #fff;
        box-shadow: var(--shadow-lg);
        transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease),
          opacity var(--dur) var(--ease), background var(--dur) var(--ease);
      }
      .fab__btn:hover { transform: translateY(-3px); }
      .fab__btn--wa { background: #25d366; }
      .fab__btn--wa:hover { background: #1fb959; color: #fff; }
      .fab__btn--call { background: var(--gold-500); color: var(--navy-900); }
      .fab__btn--call:hover { background: var(--gold-400); color: var(--navy-900); }
      .fab__btn--top {
        width: 46px;
        height: 46px;
        background: var(--navy-700);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(8px);
      }
      .fab__btn--top.is-visible { opacity: 1; visibility: visible; pointer-events: auto; transform: none; }
      .fab__btn--top:hover { background: var(--navy-800); }

      .fab__tip {
        position: absolute;
        right: calc(100% + 12px);
        top: 50%;
        transform: translateY(-50%);
        padding: 0.4rem 0.75rem;
        font-size: 0.82rem;
        font-weight: 600;
        white-space: nowrap;
        color: #fff;
        background: var(--navy-800);
        border-radius: var(--radius-sm);
        box-shadow: var(--shadow-md);
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--dur) var(--ease);
      }
      .fab__tip::after {
        content: '';
        position: absolute;
        left: 100%;
        top: 50%;
        transform: translateY(-50%);
        border: 5px solid transparent;
        border-left-color: var(--navy-800);
      }
      .fab__btn:hover .fab__tip { opacity: 1; }
      @media (max-width: 575.98px) { .fab__tip { display: none; } }
    `,
  ],
})
export class FloatingActionsComponent {
  showTop = false;
  readonly waLink = `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(
    COMPANY.whatsapp.message,
  )}`;

  constructor(@Inject(DOCUMENT) private doc: Document, private cdr: ChangeDetectorRef) {}

  @HostListener('window:scroll')
  onScroll(): void {
    const v = (this.doc.defaultView?.scrollY ?? 0) > 520;
    if (v !== this.showTop) {
      this.showTop = v;
      this.cdr.markForCheck();
    }
  }

  scrollTop(): void {
    const reduced = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.doc.defaultView?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
}
