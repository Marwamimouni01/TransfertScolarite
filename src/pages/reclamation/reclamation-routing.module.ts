import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ReclamationPage} from "./reclamation";

const routes: Routes = [
  {
    path: '',
    component: ReclamationPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReclamationPageRoutingModule {}
