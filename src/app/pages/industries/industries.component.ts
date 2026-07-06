import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { INDUSTRIES } from '../../data/industries.data';
import { SECONDARY_METRICS } from '../../data/home.data';
import { TESTIMONIALS } from '../../data/testimonials.data';

@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.scss'],
})
export class IndustriesComponent implements OnInit {
  readonly industries = INDUSTRIES;
  readonly metrics = SECONDARY_METRICS;
  readonly testimonials = TESTIMONIALS;

  readonly heroPrimary = { label: 'Book a Strategy Call', link: '/contact' };
  readonly heroSecondary = { label: 'Talk to us', link: '/contact' };

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Industries We Serve',
      description:
        'Dedicated offshore teams built around your sector — e-commerce, accounting, real estate, legal, healthcare and SaaS. We learn how your work runs, not just the tasks.',
      path: '/industries',
    });
  }
}
