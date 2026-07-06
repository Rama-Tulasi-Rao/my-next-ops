import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { ENGAGEMENT_STEPS } from '../../data/home.data';
import { COMPANY } from '../../data/site.data';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent implements OnInit {
  readonly company = COMPANY;
  readonly steps = ENGAGEMENT_STEPS;

  get waLink(): string {
    const { number, message } = this.company.whatsapp;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Contact Us',
      description:
        'Book a fifteen-minute strategy call with My Next Ops. Talk to the person who runs your account — with contact lines in the UK, UAE, Australia and the US and delivery from Bengaluru.',
      path: '/contact',
    });
  }
}
