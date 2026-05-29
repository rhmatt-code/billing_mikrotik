import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HotspotPageRoutingModule } from './hotspot-routing.module';

import { HotspotPage } from './hotspot.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HotspotPageRoutingModule
  ],
  declarations: [HotspotPage]
})
export class HotspotPageModule {}
