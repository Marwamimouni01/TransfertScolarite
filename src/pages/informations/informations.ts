import {Component} from '@angular/core';
import {
  AlertController,
  LoadingController,
  MenuController,
  ModalController,
  NavController,
  NavParams,
  Platform
} from '@ionic/angular';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";
import {environment} from "../../environments/environment";

declare function unescape(s: string): string;
declare function escape(s: string): string;
/**
 * Generated class for the InformationsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-informations',
  templateUrl: 'informations.html',
  styleUrls: ['informations.scss'],
})
export class InformationsPage {
  public login: any = this;
  public password: any = this;
  public telephone: any = this;
  public mail: any = this;
  public skype: any = this;
  public facebook: any = this;
  public instagram: any = this;
  public viber: any = this;
  public whatsapp: any = this;
  public linkedin: any = this;
  public authorizationCode: any = this;
  public adresse_url: any;
  public adresse_url_AD: any;

  public informations: any;
  public UserName: any = this;
  val_token: any;
  token: any;
  isActiveToggleTextPassword: Boolean = true;
  constructor(public platform: Platform,
              public navCtrl: NavController,
              public http: HttpClient,
              public loadingCtrl: LoadingController,
              public modalController: ModalController,
              public navParams: NavParams,
              public alerCtrl: AlertController,
              public storageService: StorageService,
              public router: Router,
  ) {
    this.adresse_url = environment.url_mobile;
    this.adresse_url_AD = environment.url_WSAD_mobile;
    this.password = navParams.get('password');
    this.telephone = navParams.get('telephone');
    this.mail = navParams.get('mail');
    this.skype = navParams.get('skype');
    this.facebook = navParams.get('facebook');
    this.instagram = navParams.get('instagram');
    this.viber = navParams.get('viber');
    this.whatsapp = navParams.get('whatsapp');
    this.linkedin = navParams.get('linkedin');
      this.storageService.read('username').then((userName: any) => {
         if (userName.value) {
          this.login = userName.value;
           this.UserName = userName.value;

        this.storageService.read('url_AD').then((adresse_url_AD: any) => {
          if (adresse_url_AD.value) {
            this.adresse_url_AD = adresse_url_AD.value;

        this.storageService.read('token').then((token: any) => {
          if (token.value) {
            this.val_token = this.utf8_to_b64(token.value);
            this.token = token.value;
          }
        });

        const headers = new HttpHeaders({
          Accept: "application/json",
          "Access-Control-Allow-Headers": "Content-Type,Authorization",
          "Content-Type": "application/json",
          Authorization: "Bearer " + this.token,
        });

        const options = { headers: headers };

        this.http.get(this.adresse_url_AD + 'wsactivedirectory/api/ExtraInformations/' + this.login, options)

          .subscribe(data => {
            this.informations = data;
            this.telephone = this.informations.telephone;
            this.mail = this.informations.mail;
            this.skype = this.informations.skype;
            this.facebook = this.informations.facebook;
            this.instagram = this.informations.instagram;
            this.viber = this.informations.viber;
            this.whatsapp = this.informations.whatsapp;
            this.linkedin = this.informations.linkedin;


          }, error => {
            if (error.status !== 401) {
              this.presentAlert("Erreur, veuillez contacter l'administrateur !");
            }
          });
      }});
    }});
  }

  public go_Validation(telephone: any, mail: any, skype: any, facebook: any, instagram: any, viber: any, whatsapp: any, linkedin: any, password: any) {

    mail = (<HTMLInputElement>document.getElementById("mail")).value;
    skype = (<HTMLInputElement>document.getElementById("skype")).value;
    facebook = (<HTMLInputElement>document.getElementById("facebook")).value;
    mail = (<HTMLInputElement>document.getElementById("mail")).value;
    instagram = (<HTMLInputElement>document.getElementById("instagram")).value;
    viber = (<HTMLInputElement>document.getElementById("viber")).value;
    whatsapp = (<HTMLInputElement>document.getElementById("whatsapp")).value;
    linkedin = (<HTMLInputElement>document.getElementById("linkedin")).value;
    password = (<HTMLInputElement>document.getElementById("password")).value;

    const headers = new HttpHeaders({
      Accept: "application/json",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
      "Content-Type": "application/json",
      Authorization: "Bearer " + this.token,
    });

    const options = { headers: headers };

    let bodyAuthorize = {
      "UserName": this.login,
      "Password": password,
      "AuthMethod": "FormsAuthentication"
    }

    this.http.post(this.adresse_url + 'api/Authorize', JSON.stringify(bodyAuthorize), options)

      .subscribe((data: any) => {

        this.authorizationCode = data.authorizationCode;

        if (data.authorizationCode != -1) {
          let body = {
            "login": this.login,
            "facebook": facebook,
            "twitter": facebook,
            "google": facebook,
            "linkedin": linkedin,
            "whatsapp": whatsapp,
            "viber": viber,
            "skype": skype,
            "instagram": instagram,
            "telephone": telephone,
            "mail": mail

          }

          this.http.post(this.adresse_url_AD + 'wsactivedirectory/api/ExtraInformations', JSON.stringify(body), options)
            .subscribe((data: any) => {
              if (data.statut != 'Processed') {

                document.getElementById("modal-valid")?.classList.add("uk-open");
                document.getElementById("modal-valid")?.classList.add("uk-flex");
              }
              else {

                document.getElementById("modal-error")?.classList.add("uk-open");
                document.getElementById("modal-error")?.classList.add("uk-flex");
              }
            }, error => {
              if (error.status !== 401) {
                this.presentAlert("Erreur, veuillez contacter l'administrateur !");
              }
            });
        } else {

          document.getElementById("modal-error-pwd")?.classList.add("uk-open");
          document.getElementById("modal-error-pwd")?.classList.add("uk-flex");
        }
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  goPass() {
    this.router.navigate(['/password']);
  }

  // Tabs

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }


  backPara() {
    this.router.navigate(['/parametres']);
  }

  goHome() {
    this.router.navigate(['/dossiers']);
  }

  goAbout() {
    this.router.navigate(['/about']);
  }

  goPara() {
    this.router.navigate(['/parametres']);
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword = this.isActiveToggleTextPassword ? false : true;
  }
  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }

  async presentAlert(message: string) {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });
    await alert.present();
  }
}
