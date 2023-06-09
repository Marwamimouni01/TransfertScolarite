import {Component, OnInit} from '@angular/core';
import {AlertController, LoadingController, MenuController, NavController, Platform} from '@ionic/angular';
import {ActivatedRoute, Router} from '@angular/router';

import {StorageService} from '../../services/storage.service';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from "../../environments/environment";

declare function unescape(s: string): string;
declare function escape(s: string): string;

@Component({
  selector: 'app-comptes',
  templateUrl: './comptes.page.html',
  styleUrls: ['./comptes.page.scss'],
})
export class ComptesPage implements OnInit {
  public comptes: any;
  public clientId: any = this;
  public UserName: string = '';
  public Password: string = '';
  public numCompte: any = this;
  public adresse_url: any = this;
  public adresse_url_AD: any = this;
  val_token: any;
  token: any;
  options: any;

  constructor(
    public platform: Platform,
    private storage: StorageService,
    public loadingCtrl: LoadingController,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    public navCtrl: NavController,
    public menuCtrl: MenuController,
    public alertCtrl: AlertController,
    public storageService: StorageService
  ) {
    this.platform.ready().then(() => {
      if (this.platform.is('desktop')) {
        this.adresse_url_AD = environment.url_WSAD_desktop;
        this.adresse_url = environment.url_desktop;
      } else {
        this.adresse_url_AD = environment.url_WSAD_mobile;
        this.adresse_url = environment.url_mobile;
      }

      this.getList();
    });
  }

  async getList() {
    let loader = await this.loadingCtrl.create({
      message: 'Veuillez patienter SVP …',
    });
    this.storage.update('ListeComptes', '');
    this.storage.read('ListeComptes').then((ListeComptes) => {

      if (ListeComptes.value == '') {
        loader.present();

        this.storageService.read('token').then((token: any) => {
          if (token.value) {
            this.val_token = this.utf8_to_b64(token.value);
            this.token = token.value;
            const headers = new HttpHeaders({
              Accept: 'application/json',
              'Access-Control-Allow-Headers': 'Content-Type,Authorization',
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + this.token,
            });
            this.options = { headers: headers };

            this.storageService.read('referentiel').then((referentiel) => {
              if (referentiel.value) {


                  this.clientId = referentiel.value;

                  // static client id just for testing :
                  // this.clientId = '000002557937';

                  this.http
                    .get(
                      this.adresse_url +
                      'api/CompteClientCrypted?referentiel=' +
                      this.clientId,
                      this.options
                    )
                    .subscribe((data: any) => {
                      this.comptes = data;

                      if (this.comptes != '') {
                        loader.dismiss();
                        for (var i = 0; i < this.comptes.length; i++) {
                          this.comptes[i].name = this.comptes[i].name.toLowerCase();
                          this.comptes[i].fullname =
                            this.comptes[i].fullname.toLowerCase();

                          this.comptes[i].accountnumber =
                            this.comptes[i].accountnumber.substr(0, 4) +
                            'XXX' +
                            this.comptes[i].accountnumber.substr(132, 6);
                        }
                        this.storage.update('ListeComptes', this.comptes);
                      } else {
                        loader.dismiss();
                        document
                          .getElementById('modal_no_account')
                          ?.classList.add('uk-open');
                        document
                          .getElementById('modal_no_account')
                          ?.classList.add('uk-flex');
                      }
                    }, error => {
                      if (error.status !== 401) {
                        this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                      }
                      loader.dismiss();
                    });
              }
            });
          }
        });

      } else {
        this.comptes = ListeComptes.value;
      }
    });
  }

  async presentAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });
    await alert.present();
  }
  ngOnInit() {}

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  public go_Mes_Cartes(cptNumberCrypted: string, fullname: string) {
    this.router.navigate(['/card-by-account'], {
      queryParams: {
        numCompte: cptNumberCrypted.slice(5, 143),
        fullname: fullname,
      },
    });
  }

  backHome() {
    this.router.navigate(['/dossiers']);
  }

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }
  goHome() {
    this.router.navigate(['/dossiers']);
  }
  goDepenses() {
    this.router.navigate(['/depenses']);
  }

  async goExtrait(c: any) {
    await this.router.navigate(['extrait'], { state: { RIB: c } });
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }

  goAide(): void {
    this.router.navigate(['/aide']);
  }
}
