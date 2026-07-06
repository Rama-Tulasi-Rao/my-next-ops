import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import {
  MISSION,
  VISION,
  STORY,
  VALUES,
  TEAM,
  WHY_OFFSHORE,
  WHY_INDIA,
} from '../../data/about.data';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent implements OnInit {
  readonly mission = MISSION;
  readonly vision = VISION;
  readonly story = STORY;
  readonly values = VALUES;
  readonly team = TEAM;
  readonly whyOffshore = WHY_OFFSHORE;
  readonly whyIndia = WHY_INDIA;

  readonly heroPrimary = { label: 'Book a Strategy Call', link: '/contact' };
  readonly heroSecondary = { label: 'Our services', link: '/services' };

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'About Us',
      description:
        'My Next Ops is a founder-led company that builds and runs managed offshore teams for operators in the UK, UAE, Australia and the US. Meet the people accountable for your account.',
      path: '/about',
    });
  }
}
