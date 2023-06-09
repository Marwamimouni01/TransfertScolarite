import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TransfertPage} from "./transfert";

const routes: Routes = [
  {
    path: '',
    component: TransfertPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransfertPageRoutingModule {}
