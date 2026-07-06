import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ICON_PATHS } from './icon-paths';

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="app-icon" [style.width.px]="size" [style.height.px]="size" [innerHTML]="svg"></span>`,
  styles: [
    `
      .app-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        flex: none;
      }
      .app-icon ::ng-deep svg {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
  ],
})
export class IconComponent implements OnChanges {
  @Input() name = '';
  @Input() size = 24;
  @Input() strokeWidth = 1.6;

  svg: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    const inner = ICON_PATHS[this.name] ?? '';
    const markup =
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${this.strokeWidth}" ` +
      `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
    this.svg = this.sanitizer.bypassSecurityTrustHtml(markup);
  }
}
