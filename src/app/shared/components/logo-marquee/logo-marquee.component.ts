import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="marquee" role="list" aria-label="Businesses we support">
      <div class="marquee__track">
        <span class="logo" role="listitem" *ngFor="let name of loop">
          <span class="logo__mark" aria-hidden="true"></span>
          {{ name }}
        </span>
      </div>
    </div>
  `,
  styles: [
    `
      .marquee {
        position: relative;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
      }
      .marquee__track {
        display: flex;
        align-items: center;
        gap: 3.25rem;
        width: max-content;
        animation: marquee 34s linear infinite;
      }
      .marquee:hover .marquee__track { animation-play-state: paused; }
      .logo {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 1.15rem;
        letter-spacing: 0.01em;
        color: var(--navy-300);
        white-space: nowrap;
        opacity: 0.85;
        transition: color var(--dur) var(--ease), opacity var(--dur) var(--ease);
      }
      .logo:hover { color: var(--navy-600); opacity: 1; }
      .logo__mark {
        width: 22px;
        height: 22px;
        border-radius: 6px;
        border: 2px solid currentColor;
        position: relative;
      }
      .logo__mark::after {
        content: '';
        position: absolute;
        inset: 4px;
        border-radius: 2px;
        background: currentColor;
        opacity: 0.35;
      }
      @keyframes marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      @media (prefers-reduced-motion: reduce) {
        .marquee__track { animation: none; flex-wrap: wrap; justify-content: center; }
      }
    `,
  ],
})
export class LogoMarqueeComponent {
  /** Placeholder company names — swap for real client logos when cleared. */
  @Input() names: string[] = [
    'Northwind',
    'Kembley',
    'Lumen Digital',
    'Aldergate',
    'Meridian',
    'Harbourline',
    'Brightfold',
    'Vantage & Co.',
  ];

  get loop(): string[] {
    return [...this.names, ...this.names];
  }
}
