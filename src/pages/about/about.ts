import { Component } from '@angular/core';
import {Router} from "@angular/router";
import {MenuController} from "@ionic/angular";
import {Browser} from "@capacitor/browser";

@Component({
  selector: 'page-about',
  templateUrl: 'about.html',
  styleUrls: ['about.scss'],
})
export class AboutPage {

  constructor(public router: Router,
              private menuCtrl: MenuController) {

  }

  backHome() {
    this.router.navigate(['/dossiers']);
  }

  // Tabs
  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  goHome() {
    this.router.navigate(['/dossiers']);

  }

  goAbout() {
    this.router.navigate(['/about']);
  }

  goPara() {
    this.router.navigate(['/parameters']);
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }

  async openURL(url: string) {
    await Browser.open({ url, windowName: '_system' });
  }
}
