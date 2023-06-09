import {Component} from '@angular/core';
import {
  AlertController,
  LoadingController,
  MenuController,
  ModalController,
  NavController,
  NavParams
} from '@ionic/angular';

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from "../../environments/environment";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";

declare function unescape(s: string): string;
declare function escape(s: string): string;
/**
 * Generated class for the SimulateurPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-simulateur',
  templateUrl: 'simulateur.html',
  styleUrls: ['simulateur.scss'],
})
export class SimulateurPage {

  public mnt: any;
  public devise: any;
  public mnt_sim: any;
  public date_systeme: string = '';
  public adresse_url: any = this;
  val_token: any;
  UserName: any;
  constructor(public http: HttpClient,
              public navCtrl: NavController,
              public loadingCtrl: LoadingController,
              public modalController: ModalController,
              public navParams: NavParams,
              public alerCtrl: AlertController,
              public storageService: StorageService,
              public router: Router,
              private menuCtrl: MenuController
              ) {

    this.storageService.read('username').then((userName: any) => {
      if (userName.value) {
        this.UserName = userName.value;
      }
    });

    this.adresse_url = environment.url_mobile;
    this.mnt = navParams.get('mnt');
    this.devise = navParams.get('devise');

    var d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    let year = String(d.getFullYear());

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    this.date_systeme = day + '/' + month + '/' + year;

  }
  token: any;

  async presentAlert() {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: 'Veuillez remplir tous les champs requis.',
      buttons: ['Retour']
    });

    await alert.present();
  }


  async presentAlertCustom(message: string) {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });
    await alert.present();
  }

  async openPop() {
    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

    if (!this.mnt || !this.devise) {
      await this.presentAlert();
    } else {
      const headers = new HttpHeaders({
        Accept: "application/json",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Content-Type": "application/json",
        Authorization: "Bearer " + this.token,
      });

      const options = { headers: headers };

      this.http
        .get(`${this.adresse_url}api/SimulateurTransfert/${this.mnt}/${this.devise}`, options)
        .subscribe(
          (data: any) => {
            this.mnt_sim = data.MONTANT;
            loader.dismiss();
              document.getElementById("modal_simulateur")?.classList.add("uk-open");
              document.getElementById("modal_simulateur")?.classList.add("uk-flex");
          },
          (error) => {
            this.presentAlertCustom("Erreur, veuillez contacter l'administrateur !");
          }
        );
    }
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  ionViewDidLoad() {
    this.storageService.read('username').then((userName: any) => {
      if (userName.value) {
        this.UserName = userName.value;
      }
    });
    this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64(token.value);
        this.token = token.value;
      }
    });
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

  goSimulateur() {
    this.router.navigate(['/simulateur']);
  }

  goTrans() {
    this.router.navigate(['/transactions']);
  }

  goAbout(): void {
    this.router.navigate(['/about']);
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }

  async dismissModal() {
    this.modalController.dismiss();
  }


  reset(): void {
    document.getElementById("modal_simulateur")?.classList.remove("uk-open");
    document.getElementById("modal_simulateur")?.classList.remove("uk-flex");
  }
}
