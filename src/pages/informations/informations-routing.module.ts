import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {InformationsPage} from "./informations";

export const LOGIN_ROUTE: Routes = [
  {
    path: '',
    component: InformationsPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(LOGIN_ROUTE)],
  exports: [RouterModule],
})
export class InformationsPageRoutingModule {}
