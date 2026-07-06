import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ComparisonRow } from '../../../models/content.models';

@Component({
  selector: 'app-comparison-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cmp">
      <div class="cmp__scroll">
        <table class="cmp__table">
          <thead>
            <tr>
              <th class="cmp__rowhead" scope="col"><span class="visually-hidden">Criteria</span></th>
              <th class="cmp__col cmp__col--mno" scope="col">
                <span class="cmp__badge">Recommended</span>
                {{ columns[0] }}
              </th>
              <th class="cmp__col" scope="col">{{ columns[1] }}</th>
              <th class="cmp__col" scope="col">{{ columns[2] }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of rows">
              <th class="cmp__rowhead" scope="row">{{ row.label }}</th>
              <td class="cmp__cell cmp__cell--mno">
                <ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{ v: row.mno, good: true }"></ng-container>
              </td>
              <td class="cmp__cell">
                <ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{ v: row.freelancers }"></ng-container>
              </td>
              <td class="cmp__cell">
                <ng-container [ngTemplateOutlet]="cell" [ngTemplateOutletContext]="{ v: row.entity }"></ng-container>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <ng-template #cell let-v="v" let-good="good">
      <ng-container *ngIf="isBool(v); else text">
        <span class="cmp__mark" [class.is-yes]="v" [class.is-no]="!v">
          <app-icon [name]="v ? 'check' : 'close'" [size]="18"></app-icon>
        </span>
      </ng-container>
      <ng-template #text><span class="cmp__val" [class.cmp__val--good]="good">{{ v }}</span></ng-template>
    </ng-template>
  `,
  styles: [
    `
      .cmp__scroll { overflow-x: auto; border-radius: var(--radius-xl); box-shadow: var(--shadow-md); border: 1px solid var(--line); }
      .cmp__table {
        width: 100%;
        min-width: 640px;
        border-collapse: collapse;
        background: #fff;
        overflow: hidden;
      }
      th, td { text-align: left; }
      .cmp__rowhead {
        padding: 1.1rem 1.4rem;
        font-family: var(--font-body);
        font-weight: 600;
        font-size: 0.95rem;
        color: var(--navy-800);
        background: var(--paper);
        white-space: nowrap;
      }
      thead .cmp__rowhead { background: transparent; }
      .cmp__col {
        padding: 1.4rem 1.4rem;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 1.02rem;
        color: var(--navy-700);
        text-align: center;
        vertical-align: bottom;
      }
      .cmp__col--mno {
        color: var(--navy-900);
        background: linear-gradient(180deg, #fbf3df 0%, rgba(251, 243, 223, 0.35) 100%);
        border-top-left-radius: var(--radius-md);
        border-top-right-radius: var(--radius-md);
      }
      .cmp__badge {
        display: block;
        margin: 0 auto 0.5rem;
        width: fit-content;
        padding: 0.25rem 0.7rem;
        font-family: var(--font-body);
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--navy-900);
        background: var(--gold-400);
        border-radius: var(--radius-pill);
      }
      .cmp__cell { padding: 1rem 1.4rem; text-align: center; border-top: 1px solid var(--line); }
      .cmp__cell--mno { background: rgba(251, 243, 223, 0.4); }
      .cmp__val { font-size: 0.92rem; color: var(--text-muted); }
      .cmp__val--good { color: var(--navy-800); font-weight: 600; }
      .cmp__mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
      }
      .cmp__mark.is-yes { color: #fff; background: var(--positive); }
      .cmp__mark.is-no { color: var(--negative); background: rgba(194, 80, 63, 0.12); }
    `,
  ],
})
export class ComparisonTableComponent {
  @Input() columns: string[] = [];
  @Input() rows: ComparisonRow[] = [];

  isBool(v: unknown): v is boolean {
    return typeof v === 'boolean';
  }
}
