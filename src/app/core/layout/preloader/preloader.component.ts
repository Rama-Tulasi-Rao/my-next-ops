import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  NgZone,
} from '@angular/core';

@Component({
  selector: 'app-preloader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pre" [class.is-hidden]="hidden" [attr.aria-hidden]="hidden">
      <div class="pre__inner">
        <span class="pre__ring"></span>
        <app-logo variant="mark"></app-logo>
      </div>
      <span class="pre__word">My<span>Next</span>Ops</span>
    </div>
  `,
  styles: [
    `
      .pre {
        position: fixed;
        inset: 0;
        z-index: var(--z-toast);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.25rem;
        background: var(--grad-hero);
        transition: opacity 0.5s var(--ease), visibility 0.5s;
      }
      .pre.is-hidden { opacity: 0; visibility: hidden; }
      .pre__inner { position: relative; display: inline-flex; align-items: center; justify-content: center; }
      .pre__ring {
        position: absolute;
        width: 72px;
        height: 72px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.12);
        border-top-color: var(--gold-400);
        animation: spin 0.9s linear infinite;
      }
      .pre__word {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.15rem;
        letter-spacing: 0.02em;
        color: #fff;
        opacity: 0.85;
      }
      .pre__word span { color: var(--gold-400); margin: 0 0.1em; }
      @keyframes spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { .pre__ring { animation: none; } }
    `,
  ],
})
export class PreloaderComponent implements AfterViewInit {
  hidden = false;

  constructor(
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      const dismiss = () => this.zone.run(() => this.hide());
      // Hide once the window finishes loading, with a graceful minimum + safety cap.
      const min = setTimeout(dismiss, 700);
      const view = this.doc.defaultView;
      if (view && this.doc.readyState !== 'complete') {
        view.addEventListener('load', () => {
          clearTimeout(min);
          setTimeout(dismiss, 300);
        }, { once: true });
      }
      // Safety: never stay longer than 2.5s.
      setTimeout(dismiss, 2500);
    });
  }

  private hide(): void {
    if (this.hidden) return;
    this.hidden = true;
    this.cdr.markForCheck();
  }
}
