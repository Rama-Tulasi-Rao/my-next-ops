import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

import { FooterComponent } from './layout/footer/footer.component';
import { FloatingActionsComponent } from './layout/floating-actions/floating-actions.component';
import { HeaderComponent } from './layout/header/header.component';
import { PreloaderComponent } from './layout/preloader/preloader.component';

const LAYOUT = [HeaderComponent, FooterComponent, FloatingActionsComponent, PreloaderComponent];

@NgModule({
  declarations: LAYOUT,
  imports: [CommonModule, SharedModule],
  exports: LAYOUT,
})
export class CoreModule {}
