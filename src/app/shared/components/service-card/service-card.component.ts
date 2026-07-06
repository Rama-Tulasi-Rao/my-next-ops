import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ServiceItem } from '../../../models/content.models';

@Component({
  selector: 'app-service-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="scard">
      <div class="scard__top">
        <span class="scard__icon">
          <app-icon [name]="service.icon" [size]="26"></app-icon>
        </span>
        <h3 class="scard__title">{{ service.title }}</h3>
      </div>
      <p class="scard__tag">{{ service.tagline }}</p>
      <p class="scard__desc" *ngIf="!compact">{{ service.description }}</p>
      <ul class="scard__handles" *ngIf="!compact">
        <li *ngFor="let h of service.handles">{{ h }}</li>
      </ul>
      <a class="btn-link-arrow scard__link" [routerLink]="link" [fragment]="service.slug">
        Explore {{ service.title }}
        <app-icon class="arrow" name="arrow-right" [size]="18"></app-icon>
      </a>
    </article>
  `,
  styles: [
    `
      .scard {
        position: relative;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        padding: 2rem 1.85rem;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease),
          border-color var(--dur) var(--ease);
      }
      .scard::before {
        content: '';
        position: absolute;
        inset: 0 0 auto 0;
        height: 3px;
        background: var(--gold-500);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform var(--dur-slow) var(--ease);
      }
      .scard:hover {
        transform: translateY(-6px);
        box-shadow: var(--shadow-lg);
        border-color: transparent;
      }
      .scard:hover::before { transform: scaleX(1); }
      .scard__top { display: flex; align-items: center; gap: 1rem; }
      .scard__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        flex: none;
        border-radius: var(--radius-md);
        color: var(--navy-700);
        background: var(--navy-50);
        transition: color var(--dur) var(--ease), background var(--dur) var(--ease);
      }
      .scard:hover .scard__icon { color: var(--gold-600); background: #fbf3df; }
      .scard__title { margin: 0; font-size: 1.28rem; }
      .scard__tag {
        margin: 0;
        font-weight: 600;
        color: var(--navy-600);
        font-size: 1.02rem;
      }
      .scard__desc { margin: 0; color: var(--text-muted); font-size: 0.96rem; line-height: 1.6; }
      .scard__handles {
        list-style: none;
        margin: 0.25rem 0 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }
      .scard__handles li {
        font-size: 0.8rem;
        font-weight: 500;
        color: var(--navy-600);
        padding: 0.3rem 0.65rem;
        background: var(--navy-50);
        border-radius: var(--radius-pill);
      }
      .scard__link { margin-top: auto; padding-top: 0.5rem; }
    `,
  ],
})
export class ServiceCardComponent {
  @Input() service!: ServiceItem;
  @Input() link = '/services';
  @Input() compact = false;
}
