import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  Renderer2,
} from '@angular/core';

/**
 * Adds a subtle fade + rise when the element scrolls into view (once).
 * Usage: <div appReveal [revealDelay]="120">…</div>
 */
@Directive({ selector: '[appReveal]' })
export class RevealOnScrollDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelay = 0;
  @Input() revealThreshold = 0.15;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private r: Renderer2, private zone: NgZone) {}

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    this.r.addClass(node, 'reveal');
    if (this.revealDelay) {
      this.r.setStyle(node, '--reveal-delay', `${this.revealDelay}ms`);
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      this.r.addClass(node, 'is-visible');
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.r.addClass(node, 'is-visible');
              this.observer?.unobserve(node);
            }
          });
        },
        { threshold: this.revealThreshold, rootMargin: '0px 0px -8% 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
