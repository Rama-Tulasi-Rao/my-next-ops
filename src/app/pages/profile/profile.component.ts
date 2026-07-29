import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { PROFILE } from '../../data/profile.data';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  readonly p = PROFILE;
  photoError = false;

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: `${this.p.name} — ${this.p.headline}`,
      description: `${this.p.name}, ${this.p.headline}, based in ${this.p.location}. Operations & transformation leader with 19+ years of experience across global markets.`,
      path: '/profile',
    });

    this.seo.setJsonLd('profile-schema', {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: this.p.name,
      jobTitle: this.p.headline,
      worksFor: { '@type': 'Organization', name: this.p.currentCompany },
      address: { '@type': 'PostalAddress', addressCountry: 'AE' },
      sameAs: [this.p.linkedin],
    });
  }

  onPhotoError(): void {
    this.photoError = true;
  }
}
