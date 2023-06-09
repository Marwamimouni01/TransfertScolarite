import {Component} from '@angular/core';
import {AlertController, LoadingController, NavController, NavParams, Platform} from '@ionic/angular';

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {StorageService} from "../../services/storage.service";
import {environment} from "../../environments/environment";
import {Router} from "@angular/router";

declare function unescape(s: string): string;
declare function escape(s: string): string;


/**
 * Generated class for the PasswordPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-password',
  templateUrl: 'password.html',
  styleUrls: ['password.scss'],
})
export class PasswordPage {

  public login: any;
  public oldpassword: any;
  public newpassword: any;
  public confirmedpassword: any;
  public authorizationCode: any = this;
  public UserName: any = this;
  public adresse_url: any;
  public adresse_url_AD: any;

  isActiveToggleTextPassword: Boolean = true;
  isActiveToggleTextPassword1: Boolean = true;
  isActiveToggleTextPassword2: Boolean = true;
  val_token: any;
  token: any;
  constructor(public platform: Platform,
              public navCtrl: NavController,
              public router: Router,
              public navParams: NavParams,
              public http: HttpClient,
              public alerCtrl: AlertController,
              public storageService: StorageService,
              public loadingController: LoadingController) {

    this.login = navParams.get('login');
    this.oldpassword = navParams.get('oldpassword');
    this.newpassword = navParams.get('newpassword');
    this.confirmedpassword = navParams.get('confirmedpassword');

    this.adresse_url = environment.url_mobile;
    this.adresse_url_AD = environment.url_WSAD_mobile;


    this.storageService.read('username').then((userName: any) => {
      if (userName.value) {
        this.UserName = userName.value;
      }
    });
    // platform.registerBackButtonAction(() => {
    //
    //   this.goHome();
    // }, 1);
  }

  public async go_Modification() {


    this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64(token.value);
        this.token = token.value;

        this.storageService.read('password').then((password: any) => {
          if (password.value) {
            //  this.storage.get('token').then((val_token) => {

            if (this.newpassword === undefined || this.oldpassword === undefined || this.oldpassword === null || this.newpassword === null || this.confirmedpassword === null || this.oldpassword === "" || this.newpassword === "" || this.confirmedpassword === "") {
              document.getElementById("modal-vide")?.classList.add("uk-open");
              document.getElementById("modal-vide")?.classList.add("uk-flex");
            } else if (!this.newpassword.match(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)) {
              document.getElementById("modal-regEx")?.classList.add("uk-open");
              document.getElementById("modal-regEx")?.classList.add("uk-flex");
            } else if (this.newpassword != this.confirmedpassword) {
              document.getElementById("modal-double-pass")?.classList.add("uk-open");
              document.getElementById("modal-double-pass")?.classList.add("uk-flex");
            } else if(this.oldpassword !== password.value) {
              document.getElementById("modal-danger-pass")?.classList.add("uk-open");
              document.getElementById("modal-danger-pass")?.classList.add("uk-flex");
            } else if (this.newpassword == this.confirmedpassword) {

              const headers = new HttpHeaders({
                Accept: "application/json",
                "Access-Control-Allow-Headers": "Content-Type,Authorization",
                "Content-Type": "application/json",
                Authorization: "Bearer " + this.token,
              });

              const options = { headers: headers };

              let body_cnx = {
                "login": this.UserName,
                "password": this.oldpassword
              }


              this.http.post(this.adresse_url_AD + '/WSactivedirectory/api/Authentication', JSON.stringify(body_cnx), options)

                .subscribe(async (data: any) => {

                  this.authorizationCode = data.authorizationCode;

                  if (data.statut == "True") {
                    if (this.newpassword == this.confirmedpassword) {
                      let body = {
                        "login": this.UserName,
                        "newpassword": this.newpassword
                      }


                      // const headers = new HttpHeaders({
                      //   Accept: "application/json",
                      //   "Access-Control-Allow-Headers": "Content-Type,Authorization",
                      //   "Content-Type": "application/json",
                      //   Authorization: "Bearer " + this.token,
                      // });
                      //
                      // const options = { headers: headers };

                      let loader = await this.loadingController.create({
                        message: 'Veuillez patienter SVP …',
                      });
                      loader.present();

                      this.http.post(this.adresse_url_AD + 'wsactivedirectory/api/ChangePassword ', JSON.stringify(body), options)
                        .subscribe((data: any) => {
                          if (data.statut == 'Processed') {
                            loader.dismiss();
                            document.getElementById("modal-success-pass")?.classList.add("uk-open");
                            document.getElementById("modal-success-pass")?.classList.add("uk-flex");
                          } else {
                            loader.dismiss();
                            document.getElementById("modal-regEx")?.classList.add("uk-open");
                            document.getElementById("modal-regEx")?.classList.add("uk-flex");
                          }
                        }, error => {
                          if (error.status !== 401) {
                            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                          }
                          loader.dismiss();
                        });
                    }
                    else {
                      document.getElementById("modal-double-pass")?.classList.add("uk-open");
                      document.getElementById("modal-double-pass")?.classList.add("uk-flex");
                    }
                  }
                  else {

                    document.getElementById("modal-danger-pass")?.classList.add("uk-open");
                    document.getElementById("modal-danger-pass")?.classList.add("uk-flex");
                  }
                }, error => {
                  if (error.status !== 401) {
                    this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                  }
                });
            }
            // });
          }
        });


      }
    });
  }

  async presentAlert(message: string) {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });

    await alert.present();
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  backInfo() {
    this.router.navigate(['/parametres']);
  }

  // Tabs

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  goHome() {
    this.router.navigate(['/dossiers']);
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  goLogin() {
    this.router.navigate(['/login']);
  }
  closeModal() {
    this.storageService.create('token', -1);
    // this.router.navigate(['/login']);
  }

  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword = !this.isActiveToggleTextPassword;
  }

  public toggleTextPassword1(): void {
    this.isActiveToggleTextPassword1 = !this.isActiveToggleTextPassword1;
  }
  public toggleTextPassword2(): void {
    this.isActiveToggleTextPassword2 = !this.isActiveToggleTextPassword2;
  }

  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }
  public getType1() {
    return this.isActiveToggleTextPassword1 ? 'password' : 'text';
  }
  public getType2() {
    return this.isActiveToggleTextPassword2 ? 'password' : 'text';
  }

  goHomeFirst() {
    document.getElementById("modal-success-pass")?.classList.remove("uk-open");
    document.getElementById("modal-success-pass")?.classList.remove("uk-flex");
    this.router.navigate(['/login']);
  }

  checkPassword() {
    if (this.newpassword.includes(this.UserName)) {
      document.getElementById("modal-pass-includes-login")?.classList.add("uk-open");
      document.getElementById("modal-pass-includes-login")?.classList.add("uk-flex");
      (<HTMLInputElement>document.getElementById("mdp1")).value = "";
      this.newpassword = "";
    }
  }
}
