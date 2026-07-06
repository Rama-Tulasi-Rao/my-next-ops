import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  TRUST_METRICS,
  WHY_FEATURES,
} from '../../data/home.data';
import { WHY_INDIA, WHY_OFFSHORE } from '../../data/about.data';
import { FAQS } from '../../data/faq.data';
import { TESTIMONIALS } from '../../data/testimonials.data';

@Component({
  selector: 'app-why-choose-us',
  templateUrl: './why-choose-us.component.html',
  styleUrls: ['./why-choose-us.component.scss'],
})
export class WhyChooseUsComponent implements OnInit {
  readonly features = WHY_FEATURES;
  readonly metrics = TRUST_METRICS;
  readonly cols = COMPARISON_COLUMNS;
  readonly rows = COMPARISON_ROWS;
  readonly whyOffshore = WHY_OFFSHORE;
  readonly whyIndia = WHY_INDIA;
  readonly testimonials = TESTIMONIALS;
  readonly faqs = FAQS.slice(0, 5);

  readonly heroPrimary = { label: 'Book a Strategy Call', link: '/contact' };
  readonly heroSecondary = { label: 'See our services', link: '/services' };

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Why Choose Us',
      description:
        'Managed offshore teams with real accountability: vetted people, a named manager who owns delivery, IP protection and security in writing, and 30-day rolling terms.',
      path: '/why-choose-us',
    });
  }
}
