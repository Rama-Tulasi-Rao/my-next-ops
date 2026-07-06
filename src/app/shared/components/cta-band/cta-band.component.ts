import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="ctaband section" [class.has-grain]="true">
      <div class="ctaband__glow" aria-hidden="true"></div>
      <div class="container-x ctaband__inner" appReveal>
        <span class="eyebrow eyebrow--center">{{ eyebrow }}</span>
        <h2 class="ctaband__title">{{ title }}</h2>
        <p class="ctaband__text lead">{{ text }}</p>
        <div class="ctaband__actions">
          <a class="btn-mno btn-gold btn-lg" [routerLink]="primaryLink">
            {{ primaryLabel }}
            <app-icon name="arrow-right" [size]="18"></app-icon>
          </a>
          <a class="btn-mno btn-ghost-light btn-lg" [routerLink]="secondaryLink" [fragment]="secondaryFragment">
            {{ secondaryLabel }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .ctaband {
        position: relative;
        overflow: hidden;
        background: var(--grad-band);
        color: var(--on-brand);
        text-align: center;
      }
      .ctaband__glow {
        position: absolute;
        top: -40%;
        left: 50%;
        transform: translateX(-50%);
        width: 680px;
        height: 680px;
        background: radial-gradient(circle, rgba(199, 154, 62, 0.16) 0%, transparent 62%);
        pointer-events: none;
      }
      .ctaband__inner {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.1rem;
        max-width: 760px;
      }
      .ctaband__title { margin: 0; color: #fff; font-size: var(--fs-h1); }
      .ctaband__text { margin: 0; color: rgba(234, 240, 255, 0.82); }
      .ctaband__actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
        margin-top: 0.8rem;
      }
    `,
  ],
})
export class CtaBandComponent {
  @Input() eyebrow = 'Let’s talk';
  @Input() title = 'Ready to build your offshore team?';
  @Input() text =
    'Book a short strategy call. We’ll learn how you work, then come back with vetted people and a clear plan.';
  @Input() primaryLabel = 'Book a Strategy Call';
  @Input() primaryLink = '/contact';
  @Input() secondaryLabel = 'See How It Works';
  @Input() secondaryLink = '/';
  @Input() secondaryFragment = 'how-it-works';
}
