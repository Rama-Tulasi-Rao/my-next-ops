import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COMPANY, FOOTER_NAV } from '../../../data/site.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  readonly company = COMPANY;
  readonly columns = FOOTER_NAV;
  readonly year = new Date().getFullYear();
}
