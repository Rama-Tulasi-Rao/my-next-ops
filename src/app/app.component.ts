import { Component, OnInit } from '@angular/core';
import { SeoService } from './core/services/seo.service';
import { COMPANY } from './data/site.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    // Organization structured data — set once for the whole site.
    this.seo.setJsonLd('org-schema', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.url,
      email: COMPANY.email,
      description:
        'My Next Ops builds and runs offshore teams for businesses in the UK, UAE, Australia and the US — recruitment, staffing, virtual assistants and operations support.',
      areaServed: ['GB', 'AE', 'AU', 'US'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: COMPANY.address.city,
        addressCountry: COMPANY.address.country,
      },
      contactPoint: COMPANY.phones.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.tel,
        contactType: 'sales',
        areaServed: p.region,
      })),
      sameAs: COMPANY.social.map((s) => s.url),
    });
  }
}
