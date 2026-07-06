import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CountUpDirective } from './directives/count-up.directive';
import { RevealOnScrollDirective } from './directives/reveal-on-scroll.directive';

import { ComparisonTableComponent } from './components/comparison-table/comparison-table.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { CtaBandComponent } from './components/cta-band/cta-band.component';
import { FaqAccordionComponent } from './components/faq-accordion/faq-accordion.component';
import { FeatureCardComponent } from './components/feature-card/feature-card.component';
import { HeroComponent } from './components/hero/hero.component';
import { IconComponent } from './components/icon/icon.component';
import { IndustryCardComponent } from './components/industry-card/industry-card.component';
import { LogoComponent } from './components/logo/logo.component';
import { LogoMarqueeComponent } from './components/logo-marquee/logo-marquee.component';
import { NewsletterComponent } from './components/newsletter/newsletter.component';
import { ProcessStepsComponent } from './components/process-steps/process-steps.component';
import { SectionHeadingComponent } from './components/section-heading/section-heading.component';
import { SecurityBadgesComponent } from './components/security-badges/security-badges.component';
import { ServiceCardComponent } from './components/service-card/service-card.component';
import { StatCounterComponent } from './components/stat-counter/stat-counter.component';
import { TestimonialSliderComponent } from './components/testimonial-slider/testimonial-slider.component';

const SHARED = [
  // directives
  RevealOnScrollDirective,
  CountUpDirective,
  // components
  IconComponent,
  LogoComponent,
  SectionHeadingComponent,
  StatCounterComponent,
  FeatureCardComponent,
  ServiceCardComponent,
  IndustryCardComponent,
  ProcessStepsComponent,
  SecurityBadgesComponent,
  CtaBandComponent,
  LogoMarqueeComponent,
  NewsletterComponent,
  HeroComponent,
  TestimonialSliderComponent,
  FaqAccordionComponent,
  ComparisonTableComponent,
  ContactFormComponent,
];

@NgModule({
  declarations: SHARED,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  exports: [...SHARED, CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
})
export class SharedModule {}
