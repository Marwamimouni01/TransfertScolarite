import {NgModule} from '@angular/core';
import {CommonModule} from "@angular/common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {IonicModule} from "@ionic/angular";
import {GereInformationsRoutingModule} from "./gererinfo-routing.module";

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GereInformationsRoutingModule,
    ReactiveFormsModule
  ],
})
export class GereInformationsPageModule {}
