import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintVoucherPageRoutingModule } from './print-voucher-routing.module';

import { PrintVoucherPage } from './print-voucher.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintVoucherPageRoutingModule
  ],
  declarations: [PrintVoucherPage]
})
export class PrintVoucherPageModule {}
