import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Industry } from '../../../models/content.models';

@Component({
  selector: 'app-industry-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="icard" [id]="industry.slug">
      <div class="icard__media">
        <img
          [src]="industry.image"
          [alt]="industry.name + ' — offshore support from My Next Ops'"
          loading="lazy"
          width="640"
          height="420"
        />
        <span class="icard__chip">
          <app-icon [name]="industry.icon" [size]="18"></app-icon>
          {{ industry.name }}
        </span>
      </div>
      <div class="icard__body">
        <p class="icard__outcome">{{ industry.outcome }}</p>
        <ul class="icard__roles">
          <li *ngFor="let r of industry.roles">
            <app-icon name="check" [size]="16"></app-icon>{{ r }}
          </li>
        </ul>
      </div>
    </article>
  `,
  styles: [
    `
      .icard {
        height: 100%;
        display: flex;
        flex-direction: column;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        overflow: hidden;
        box-shadow: var(--shadow-sm);
        transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
      }
      .icard:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
      .icard__media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
      .icard__media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform var(--dur-slow) var(--ease);
      }
      .icard:hover .icard__media img { transform: scale(1.05); }
      .icard__chip {
        position: absolute;
        left: 1rem;
        bottom: 1rem;
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.5rem 0.9rem;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--navy-800);
        border-radius: var(--radius-pill);
        background: rgba(252, 252, 253, 0.85);
        backdrop-filter: blur(10px);
        box-shadow: var(--shadow-sm);
      }
      .icard__chip app-icon { color: var(--gold-600); }
      .icard__body { padding: 1.6rem 1.6rem 1.8rem; display: flex; flex-direction: column; gap: 1.1rem; }
      .icard__outcome { margin: 0; color: var(--text); font-size: 0.98rem; line-height: 1.6; }
      .icard__roles { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.55rem; }
      .icard__roles li {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-size: 0.9rem;
        color: var(--text-muted);
      }
      .icard__roles app-icon { color: var(--gold-600); flex: none; }
    `,
  ],
})
export class IndustryCardComponent {
  @Input() industry!: Industry;
}
