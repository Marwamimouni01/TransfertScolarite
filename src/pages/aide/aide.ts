import {Component} from '@angular/core';
import {MenuController, NavController, NavParams} from '@ionic/angular';
import {Router} from "@angular/router";

/**
 * Generated class for the AidePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-aide',
  templateUrl: 'aide.html',
  styleUrls: ['aide.scss'],
})
export class AidePage {

  constructor(public navCtrl: NavController,
              public navParams: NavParams,
              private router: Router,
              private menuCtrl: MenuController
  ) {
  }

  // Tabs
  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  goHome(): void {
    this.router.navigate(['/dossiers']);
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }
}
