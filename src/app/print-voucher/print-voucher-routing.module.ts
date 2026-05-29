import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PrintVoucherPage } from './print-voucher.page';

const routes: Routes = [
  {
    path: '',
    component: PrintVoucherPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrintVoucherPageRoutingModule {}
