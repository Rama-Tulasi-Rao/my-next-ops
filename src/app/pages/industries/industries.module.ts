import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { IndustriesRoutingModule } from './industries-routing.module';
import { IndustriesComponent } from './industries.component';

@NgModule({
  declarations: [IndustriesComponent],
  imports: [SharedModule, IndustriesRoutingModule],
})
export class IndustriesModule {}
