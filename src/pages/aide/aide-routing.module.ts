import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AidePage} from "./aide";

const routes: Routes = [
  {
    path: '',
    component: AidePage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AidePageRoutingModule {}
