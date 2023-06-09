import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TransactionsPage} from "./transactions";

const routes: Routes = [
  {
    path: '',
    component: TransactionsPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionsPageRoutingModule {}
