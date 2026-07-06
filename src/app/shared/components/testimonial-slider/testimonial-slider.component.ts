import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  NgZone,
  OnDestroy,
} from '@angular/core';
import { Testimonial } from '../../../models/content.models';

@Component({
  selector: 'app-testimonial-slider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonial-slider.component.html',
  styleUrls: ['./testimonial-slider.component.scss'],
})
export class TestimonialSliderComponent implements AfterViewInit, OnDestroy {
  @Input() items: Testimonial[] = [];
  active = 0;
  private timer?: ReturnType<typeof setInterval>;

  constructor(private cdr: ChangeDetectorRef, private zone: NgZone) {}

  ngAfterViewInit(): void {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || this.items.length <= 1) return;
    this.zone.runOutsideAngular(() => {
      this.timer = setInterval(() => this.zone.run(() => this.go(this.active + 1)), 7000);
    });
  }

  go(index: number): void {
    const len = this.items.length;
    this.active = ((index % len) + len) % len;
    this.cdr.markForCheck();
  }

  next(): void {
    this.go(this.active + 1);
    this.restart();
  }
  prev(): void {
    this.go(this.active - 1);
    this.restart();
  }
  select(i: number): void {
    this.go(i);
    this.restart();
  }

  pause(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
  }
  private restart(): void {
    this.pause();
  }

  ngOnDestroy(): void {
    this.pause();
  }
}
