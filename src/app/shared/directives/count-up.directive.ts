import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
} from '@angular/core';

/**
 * Animates a number from 0 to [countUp] when it first enters the viewport.
 * Usage: <span [countUp]="60" prefix="" suffix="%" [decimals]="0">0</span>
 */
@Directive({ selector: '[countUp]' })
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input('countUp') end = 0;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() decimals = 0;
  @Input() duration = 1600;

  private observer?: IntersectionObserver;
  private started = false;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      this.render(this.end);
      return;
    }

    this.render(0);
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.started) {
              this.started = true;
              this.animate();
              this.observer?.unobserve(node);
            }
          });
        },
        { threshold: 0.4 },
      );
      this.observer.observe(node);
    });
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / this.duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      this.render(this.end * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.render(this.end);
      }
    };
    requestAnimationFrame(step);
  }

  private render(value: number): void {
    const num = value.toFixed(this.decimals);
    this.el.nativeElement.textContent = `${this.prefix}${num}${this.suffix}`;
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
