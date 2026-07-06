import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Metric } from '../../../models/content.models';

export interface HeroCta {
  label: string;
  link: string;
  fragment?: string;
}

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() titleAccent = '';
  @Input() titleAfter = '';
  @Input() subtitle = '';
  @Input() primary?: HeroCta;
  @Input() secondary?: HeroCta;
  @Input() metrics: Metric[] = [];
  @Input() image = '';
  @Input() imageAlt = '';
  @Input() align: 'split' | 'center' = 'split';
  @Input() note = '';
}
