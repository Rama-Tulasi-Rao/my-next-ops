import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { MAIN_NAV, PRIMARY_CTA } from '../../../data/site.data';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly nav = MAIN_NAV;
  readonly cta = PRIMARY_CTA;
  scrolled = false;
  mobileOpen = false;
  private sub?: Subscription;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(DOCUMENT) private doc: Document,
  ) {}

  ngOnInit(): void {
    this.sub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.closeMobile());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const s = (this.doc.defaultView?.scrollY ?? 0) > 24;
    if (s !== this.scrolled) {
      this.scrolled = s;
      this.cdr.markForCheck();
    }
  }

  toggleMobile(): void {
    this.mobileOpen = !this.mobileOpen;
    this.doc.body.style.overflow = this.mobileOpen ? 'hidden' : '';
  }

  closeMobile(): void {
    if (!this.mobileOpen) return;
    this.mobileOpen = false;
    this.doc.body.style.overflow = '';
    this.cdr.markForCheck();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.doc.body.style.overflow = '';
  }
}
