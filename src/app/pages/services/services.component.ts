import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../data/services.data';
import { COMPARISON_COLUMNS, COMPARISON_ROWS, PROCESS_STEPS } from '../../data/home.data';
import { FAQS } from '../../data/faq.data';
import { HeroCta } from '../../shared/components/hero/hero.component';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
})
export class ServicesComponent implements OnInit {
  readonly services = SERVICES;
  readonly steps = PROCESS_STEPS;
  readonly cols = COMPARISON_COLUMNS;
  readonly rows = COMPARISON_ROWS;
  readonly faqs = FAQS.slice(0, 6);

  readonly heroPrimary: HeroCta = { label: 'Book a Strategy Call', link: '/contact' };
  readonly heroSecondary: HeroCta = { label: 'See how it works', link: '/', fragment: 'engagement' };

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Services',
      description:
        'Recruitment, offshore staffing, virtual assistants, operations management, back-office support, process improvement and operational consulting — dedicated teams that cut cost and take work off your plate.',
      path: '/services',
    });
  }
}
