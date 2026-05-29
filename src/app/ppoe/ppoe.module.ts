import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PpoePageRoutingModule } from './ppoe-routing.module';

import { PpoePage } from './ppoe.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PpoePageRoutingModule
  ],
  declarations: [PpoePage]
})
export class PpoePageModule {}
  