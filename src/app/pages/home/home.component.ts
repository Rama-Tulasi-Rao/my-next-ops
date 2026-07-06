import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  PROCESS_STEPS,
  TRUST_METRICS,
  WHY_FEATURES,
} from '../../data/home.data';
import { FAQS } from '../../data/faq.data';
import { INDUSTRIES } from '../../data/industries.data';
import { SERVICES } from '../../data/services.data';
import { TESTIMONIALS } from '../../data/testimonials.data';
import { PRIMARY_CTA, SECONDARY_CTA } from '../../data/site.data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  readonly metrics = TRUST_METRICS;
  readonly features = WHY_FEATURES;
  readonly services = SERVICES.slice(0, 6);
  readonly steps = PROCESS_STEPS;
  readonly comparisonColumns = COMPARISON_COLUMNS;
  readonly comparisonRows = COMPARISON_ROWS;
  readonly industries = INDUSTRIES.slice(0, 3);
  readonly testimonials = TESTIMONIALS;
  readonly faqs = FAQS.slice(0, 6);

  readonly heroPrimary = { label: PRIMARY_CTA.label, link: PRIMARY_CTA.path };
  readonly heroSecondary = { label: SECONDARY_CTA.label, link: '/', fragment: 'how-it-works' };

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Offshore Teams That Run Your Operations',
      description:
        'My Next Ops builds and runs dedicated offshore teams for businesses in the UK, UAE, Australia and the US. Cut staffing cost 50–70%, hire in under 21 days, and get a team that overlaps your working day.',
      path: '/',
    });
  }
}
