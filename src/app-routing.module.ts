import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {DossierPageModule} from "./pages/dossiers/dossiers.module";
import {ParametresPageModule} from "./pages/parametres/parametres.module";

export const HOME_ROUTE: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./pages/login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'home',
    loadChildren: () =>
      import('./pages/home/home.module').then((m) => m.HomePageModule),
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'password-oublie',
    loadChildren: () => import('./pages/password-oublie/password-oublie.module').then( m => m.PasswordOubliePageModule)
  },
  {
    path: 'adhesion',
    loadChildren: () => import('./pages/adhesion/adhesion.module').then( m => m.AdhesionPageModule)
  },
  {
    path: 'dossiers',
    loadChildren: () => import('./pages/dossiers/dossiers.module').then( m => m.DossierPageModule)
  },
  {
    path: 'aide',
    loadChildren: () => import('./pages/aide/aide.module').then( m => m.AidePageModule)
  },
  {
    path: 'about',
    loadChildren: () => import('./pages/about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'simulateur',
    loadChildren: () => import('./pages/simulateur/simulateur.module').then( m => m.SimulateurPageModule)
  },
  {
    path: 'informations',
    loadChildren: () => import('./pages/gere-informations/gere-informations.module').then( m => m.GereInformationsPageModule)
  },
  {
    path: 'reclamation',
    loadChildren: () => import('./pages/reclamation/reclamation.module').then( m => m.ReclamationPageModule)
  },
  {
    path: 'parametres',
    loadChildren: () => import('./pages/parametres/parametres.module').then( m => m.ParametresPageModule)
  },
  {
    path: 'mes-informations',
    loadChildren: () => import('./pages/informations/informations.module').then( m => m.InformationsPageModule)
  },
  {
    path: 'password',
    loadChildren: () => import('./pages/password/password.module').then( m => m.PasswordPageModule)
  },
  {
    path: 'transfert',
    loadChildren: () => import('./pages/transfert/transfert.module').then( m => m.TransfertPageModule)
  },
  {
    path: 'tracker',
    loadChildren: () => import('./pages/tracker/tracker.module').then( m => m.TrackerPageModule)
  },
  {
    path: 'transactions',
    loadChildren: () => import('./pages/transactions/transactions.module').then( m => m.TransactionsPageModule)
  },
  {
    path: 'comptes',
    loadChildren: () => import('./pages/comptes/comptes.module').then( m => m.ComptesPageModule)
  },
  {
    path: 'extrait',
    loadChildren: () => import('./pages/extrait/extrait.module').then( m => m.ExtraitPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(HOME_ROUTE, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
