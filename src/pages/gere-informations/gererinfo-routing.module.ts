import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {GereInformationsPage} from "./gere-informations";

const routes: Routes = [
  {
    path: '',
    component: GereInformationsPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GereInformationsRoutingModule {}
