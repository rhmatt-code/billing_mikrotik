import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PpoePage } from './ppoe.page';

const routes: Routes = [
  {
    path: '',
    component: PpoePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PpoePageRoutingModule {}
