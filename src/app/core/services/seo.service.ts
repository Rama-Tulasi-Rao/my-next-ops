import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { COMPANY } from '../../data/site.data';
import { SeoData } from '../../models/content.models';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly defaultImage = COMPANY.url + '/assets/images/scenes/team-strategy-meeting.jpg';

  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  update(data: SeoData): void {
    const fullTitle = data.title.includes(COMPANY.name)
      ? data.title
      : `${data.title} | ${COMPANY.name}`;
    const url = COMPANY.url + (data.path === '/' ? '' : data.path);
    const image = data.image ?? this.defaultImage;

    this.title.setTitle(fullTitle);

    this.setTag('name', 'description', data.description);
    this.setCanonical(url);

    // Open Graph
    this.setTag('property', 'og:title', fullTitle);
    this.setTag('property', 'og:description', data.description);
    this.setTag('property', 'og:url', url);
    this.setTag('property', 'og:image', image);
    this.setTag('property', 'og:type', data.type ?? 'website');
    this.setTag('property', 'og:site_name', COMPANY.name);

    // Twitter
    this.setTag('name', 'twitter:card', 'summary_large_image');
    this.setTag('name', 'twitter:title', fullTitle);
    this.setTag('name', 'twitter:description', data.description);
    this.setTag('name', 'twitter:image', image);
  }

  private setTag(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content } as any);
  }

  private setCanonical(url: string): void {
    let link = this.doc.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** Inject (or replace) a JSON-LD structured-data block by id. */
  setJsonLd(id: string, schema: Record<string, unknown>): void {
    const existing = this.doc.getElementById(id);
    if (existing) {
      existing.textContent = JSON.stringify(schema);
      return;
    }
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(schema);
    this.doc.head.appendChild(script);
  }
}
