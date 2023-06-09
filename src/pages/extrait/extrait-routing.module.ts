import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExtraitPage } from './extrait.page';

const routes: Routes = [
  {
    path: '',
    component: ExtraitPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExtraitPageRoutingModule {}
