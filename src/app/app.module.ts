import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { ProfileHotspotComponent } from './modal/profile-hotspot/profile-hotspot.component';
import { GenerateHotspotComponent } from './modal/generate-hotspot/generate-hotspot.component';
import { SecretPpoeComponent } from './modal/secret-ppoe/secret-ppoe.component';
import { ProfilePpoeComponent } from './modal/profile-ppoe/profile-ppoe.component';

@NgModule({
  declarations: [
    AppComponent,
    ProfileHotspotComponent,
    GenerateHotspotComponent,
    SecretPpoeComponent,
    ProfilePpoeComponent
  ],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, FormsModule],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}
