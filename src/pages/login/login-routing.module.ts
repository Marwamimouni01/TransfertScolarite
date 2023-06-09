import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LoginPage } from './login.page';

export const LOGIN_ROUTE: Routes = [
  {
    path: '',
    component: LoginPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(LOGIN_ROUTE)],
  exports: [RouterModule],
})
export class LoginPageRoutingModule {}
