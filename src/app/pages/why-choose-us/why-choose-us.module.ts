import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { WhyChooseUsRoutingModule } from './why-choose-us-routing.module';
import { WhyChooseUsComponent } from './why-choose-us.component';

@NgModule({
  declarations: [WhyChooseUsComponent],
  imports: [SharedModule, WhyChooseUsRoutingModule],
})
export class WhyChooseUsModule {}
