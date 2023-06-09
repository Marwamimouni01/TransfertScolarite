import {Component} from '@angular/core';
import {MenuController, NavController, NavParams} from '@ionic/angular';
import {Router} from "@angular/router";

/**
 * Generated class for the ParametresPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-parametres',
  templateUrl: 'parametres.html',
  styleUrls: ['parametres.scss'],
})
export class ParametresPage {

  constructor(public navCtrl: NavController,
              public navParams: NavParams,
              public router: Router,
              private menuCtrl: MenuController) {
  }

  goInfo() {
    this.router.navigate(['/mes-informations']);
  }

  goPass() {
    this.router.navigate(['/password']);
  }

  // Tabs

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  goHome(): void {
    this.router.navigate(['/dossiers']);
  }

  goAide(): void {
    this.router.navigate(['/aide']);
  }

  // Menu

  goPara() {
    this.router.navigate(['/para']);
  }

  goAbout(): void {
    this.router.navigate(['/about']);
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }
}
