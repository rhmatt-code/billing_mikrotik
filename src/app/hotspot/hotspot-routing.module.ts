import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HotspotPage } from './hotspot.page';

const routes: Routes = [
  {
    path: '',
    component: HotspotPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HotspotPageRoutingModule {}
