import { Component, OnInit } from '@angular/core';

import {NavController, LoadingController, Platform, AlertController} from '@ionic/angular';
import { Router, ActivatedRoute } from '@angular/router';

import { StorageService } from '../../services/storage.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Browser } from '@capacitor/browser';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  Menu: any;
  private resetBackButton: any;
  public UserName: any = this;
  public Password: any = this;
  private token: any = 1;
  isActiveToggleTextPassword: Boolean = true;
  isActiveToggleTextPassword1: Boolean = true;
  public popupschool: any = true;

  public showErrorLogin: boolean = false;
  public clientId: any;
  public comptes: any;
  public cptPrincipal: any;
  public adresse_url = environment.url_mobile;
  public adresse_url_WSAD = environment.url_WSAD_mobile;

  public link_Update: any = this;
  public latest_APK_version: any = this;
  public apk_ver = '3.1.6';
  public numerodetel: any;

  public newpassword: any;
  public confirmedpassword: any;
  id: any;
  otp: any;
  numero_tel: any;
  public UserNameDigiTransfert: any;
  urlImagePub = '';
  textPub = '';
  LinkPub = '';
  statut = '';
  colorButton = '#3659A2';
  val_token: any;
  options: any;

  constructor(
    public platform: Platform,
    private storageService: StorageService,
    public loadingCtrl: LoadingController,
    private http: HttpClient,
    private router: Router,
    private alertCtrl: AlertController,
    private route: ActivatedRoute,
    public navCtrl: NavController //public navParams: NavParams,
  ) {}

  ngOnInit() {
    this.platform.ready().then(() => {
      localStorage.setItem('popupschool', this.popupschool);
      localStorage.setItem('mntSejourReste', '');
      localStorage.setItem('mntInstallationReste', '');
      localStorage.setItem('numcompte', '');
      localStorage.setItem('numtelminimized', '');
      localStorage.setItem('numTel', '');
      localStorage.setItem('selectedFolder', '');
      localStorage.setItem('nbrNoeud', '');

      localStorage.setItem('nodesc', JSON.stringify([]));
      localStorage.setItem('NOM_BENEFICIAIRE', '');
      localStorage.setItem('CodeBanque', '');
      localStorage.setItem('refReglement', '');
      localStorage.setItem('JourTRK', '');
      // Update this part
      this.route.queryParams.subscribe((params) => {
        this.UserName = params['UserName'];
        this.Password = params['Password'];
        localStorage.clear();
        this.storageService.clear();
      });
      this.adresse_url = environment.url_mobile;
      this.adresse_url_WSAD = environment.url_WSAD_mobile;
    });

    this.storageService.read('UserNameDigiTransfert').then((data: any) => {
      setTimeout(() => {
        this.UserNameDigiTransfert = data.value;
        this.UserName = this.UserNameDigiTransfert;
      }, 100);
    });

    this.ionViewDidLoad();
  }

  b64_to_utf8(str: any) {
    const codeUnits = new Uint16Array(str.length);
    for (let i = 0; i < codeUnits.length; i++) {
      codeUnits[i] = str.charCodeAt(i);
    }
    return btoa(String.fromCharCode(...new Uint8Array(codeUnits.buffer)));
  }

  utf8_to_b64(encoded: any) {
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return String.fromCharCode(...new Uint16Array(bytes.buffer));
  }

  resetUser() {
    this.UserName = '';
    this.UserNameDigiTransfert = '';
    this.storageService.update('UserNameDigiTransfert', '');
  }

  ionViewDidLoad() {
    this.urlImagePub = '';
    this.textPub = '';
    this.LinkPub = '';
    this.statut = '';
    this.storageService.update('token', -1);
    this.http
      .get(
        this.adresse_url +
        'banks/10/request/Digi_transfert_Version?id_APK=' +
        this.apk_ver,
        this.options
      )

      .subscribe((data: any) => {
    
        if (data.statut == 'Critique' || data.statut == 'Importante') {
          this.link_Update = data.url_APK;
          this.latest_APK_version = data.version_APK;
          const modal_update_force = document.getElementById(
            'modal-uppdate_force'
          );
          if (modal_update_force) {
            modal_update_force.classList.add('uk-open');
            modal_update_force.classList.add('uk-flex');
          }
        } else if (data.statut == 'Normal') {
          this.link_Update = data.url_APK;
          this.latest_APK_version = data.version_APK;
          const modal_uppdate = document.getElementById('modal-uppdate');
          if (modal_uppdate) {
            modal_uppdate.classList.add('uk-open');
            modal_uppdate.classList.add('uk-open');
          }
        }
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });

    let details = [];
    this.http
      .get(this.adresse_url + 'api/getPublicites/DigiTransfert', this.options)
      .subscribe((data: any) => {
        details = data.App;
        for (let i = 0; i < details.length; i++) {
          if (data.App[i].App_Name == 'DigiTransfert') {
            this.urlImagePub = data.App[i].urlImage;
            this.textPub = data.App[i].titleButton;
            // this.textPub = data.App[i].titleButton;
            this.textPub = 'Visiter';
            this.colorButton = data.App[i].colorButton;
            this.LinkPub =
              'http://www.stb.com.tn/en/produits/particuliers/transfert-au-titre-de-frais-de-scolarite/';
            this.statut = data.App[i].statut;
            // let colorBtn = "#0089cf";
            if (data.App[0].statut != 'Active') {
              const buttonPub = document.getElementById('buttonPub');
              if (buttonPub) {
                buttonPub.setAttribute(
                  'style',
                  ' background: ' +
                  this.colorButton +
                  ' ; font-size: 15px; font-weight: bold; height: 39px; border-radius: 50px; color: #fff; box-shadow: 0 8px 20px rgb(22 23 7);'
                );
              }
              const modal_uppdate1 = document.getElementById('modal-uppdate1');
              if (modal_uppdate1) {
                modal_uppdate1.classList.add('uk-open');
                modal_uppdate1.classList.add('uk-flex');
              }
            }
          }
        }
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });
  }

  async participer() {
    this.ClosePopup();

    await Browser.open({
      url: this.LinkPub,
      windowName: '_system',
      toolbarColor: '#ffffff',
      presentationStyle: 'fullscreen',
    });
  }
  ClosePopup() {
    const modal_uppdate1 = document.getElementById('modal-uppdate1');
    if (modal_uppdate1) {
      modal_uppdate1.classList.remove('uk-open');
      modal_uppdate1.classList.remove('uk-flex');
    }
  }

  ionViewDidEnter() {
    if (this.resetBackButton) {
      this.resetBackButton();
    }
    this.platform.backButton.unsubscribe();
  }

  ionViewWillLeave() {
    if (this.resetBackButton) {
      this.resetBackButton();
      this.resetBackButton = null;
    }
  }

  async goHome(UserName: any, Password: any) {
    let loader = await this.loadingCtrl.create({
      message: 'Connexion en cours  …',
    });
    if (this.UserName === undefined || this.Password === undefined) {
      const element = document.getElementById('b_tt');
      if (element) {
        element.click();
      }
    } else {
      this.showErrorLogin = false;
      let body = {
        AppName: 'DigiOPA',
      };

      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
      });
      const options = { headers: headers };
      await loader.dismiss();

      loader = await this.loadingCtrl.create({
        message: 'Authentification en cours ...',
      });
      await loader.present();

      this.http
        .post(
          'https://stbdigital.stb.com.tn/PlateformeApi_Externe/api/TokenApp',
          JSON.stringify(body),
          options
        )
        .pipe(map((res: any) => res))
        .subscribe((data) => {
          this.token = data.token;
          this.val_token = this.b64_to_utf8(data.token);

          const headers = new HttpHeaders({
            Accept: "application/json",
            "Access-Control-Allow-Headers": "Content-Type,Authorization",
            "Content-Type": "application/json",
            Authorization: "Bearer " + this.token,
          });

          this.options = { headers: headers };

          localStorage.setItem('token', this.b64_to_utf8(data.token));
          this.storageService.create('token', data.token);

          this.storageService.create('username', this.UserName);
          this.storageService.create('password', this.Password);

          // make out the App after 5 min
          setTimeout(() => {
            localStorage.setItem('token', this.b64_to_utf8('-1'));
            this.router.navigate(['/login']);
          }, 900000);

          if (this.token != -1) {
            this.storageService.create('isAuthentified', 1);
            let body_cnx = {
              login: this.UserName,
              password: this.Password,
            };

            this.http
              .post(
                this.adresse_url_WSAD + 'WSactivedirectory/api/Authentication',
                JSON.stringify(body_cnx),
                this.options
              )
              .subscribe(
                (data: any) => {
                  this.numero_tel = data.statut.substring(7);
                  if (data.statut == 'True') {
                    loader.dismiss();
                    localStorage.setItem("pwd",this.Password);
                    this.router.navigate(['/dossiers'], {
                      queryParams: {
                        UserName: this.UserName,
                        Password: this.Password,
                      },
                    });
                  } else if (data.statut.includes('checked')) {
                    loader.dismiss();
                    (<HTMLInputElement>(
                      document.getElementById('input01')
                    )).value = '';
                    (<HTMLInputElement>(
                      document.getElementById('input02')
                    )).value = '';
                    (<HTMLInputElement>(
                      document.getElementById('input03')
                    )).value = '';
                    (<HTMLInputElement>(
                      document.getElementById('input04')
                    )).value = '';
                    this.numerodetel = data.statut.substring(7);
                    (<HTMLInputElement>(
                      document.getElementById('input00')
                    )).innerHTML =
                      '(216) ' +
                      this.numerodetel.substring(0, 2) +
                      ' **** ' +
                      this.numerodetel.substring(6);

                    const modal_infos = document.getElementById('modal-infos');
                    if (modal_infos) {
                      modal_infos.classList.add('uk-open');
                      modal_infos.classList.add('uk-flex');
                    }
                  } else {
                    loader.dismiss();
                    const modal_auth_failed =
                      document.getElementById('modal-auth-failed');
                    if (modal_auth_failed) {
                      modal_auth_failed.classList.add('uk-open');
                      modal_auth_failed.classList.add('uk-flex');
                    }
                  }
                },
                (error) => {
                  loader.dismiss();

                  const modal_service =
                    document.getElementById('modal-service');
                  if (modal_service) {
                    modal_service.classList.add('uk-open');
                    modal_service.classList.add('uk-flex');
                  }
                }
              );
          } else {
            loader.dismiss();
            this.showErrorLogin = true;
            this.router.navigate(['/login']);
          }
        }, error => {
          if (error.status !== 401) {
            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          }
          loader.dismiss();
        });
    }
  }

  goHomeFirst() {
    const modal_infos = document.getElementById('modal-infos');
    if (modal_infos) {
      modal_infos.classList.remove('uk-open');
      modal_infos.classList.remove('uk-flex');
    }
    const modal_tel_mdp = document.getElementById('modal-tel-mdp');
    if (modal_tel_mdp) {
      modal_tel_mdp.classList.remove('uk-open');
      modal_tel_mdp.classList.remove('uk-flex');
    }
    const modal_change_mdp = document.getElementById('modal-change-mdp');
    if (modal_change_mdp) {
      modal_change_mdp.classList.remove('uk-open');
      modal_change_mdp.classList.remove('uk-flex');
    }
    const modal_success_pass = document.getElementById('modal-success-pass');
    if (modal_success_pass) {
      modal_success_pass.classList.remove('uk-open');
      modal_success_pass.classList.remove('uk-flex');
    }
    this.router.navigate(['/login']);
  }

  New_Password() {
    var input1 = (<HTMLInputElement>document.getElementById('input10')).value;
    var input2 = (<HTMLInputElement>document.getElementById('input20')).value;
    var input3 = (<HTMLInputElement>document.getElementById('input30')).value;
    var input4 = (<HTMLInputElement>document.getElementById('input40')).value;
    var input5 = (<HTMLInputElement>document.getElementById('input50')).value;

    this.otp = input1 + input2 + input3 + input4 + input5;
    let bodyfindotp = {
      login: this.UserName,
      action: 'Resetpassword',
      otp: this.otp,
    };

    this.http
      .post(
        'https://stbdigital.stb.com.tn/PlateformeApi_Externe/api/GetOTP/',
        JSON.stringify(bodyfindotp),
        this.options
      )

      .subscribe((data: any) => {
        if (data.OTP.Statut == 'Denied') {
          const modal_tel = document.getElementById('modal-tel');
          if (modal_tel) {
            modal_tel.classList.add('uk-open');
            modal_tel.classList.add('uk-flex');
          }

          (<HTMLInputElement>document.getElementById('input10')).value = '';
          (<HTMLInputElement>document.getElementById('input20')).value = '';
          (<HTMLInputElement>document.getElementById('input30')).value = '';
          (<HTMLInputElement>document.getElementById('input40')).value = '';
          (<HTMLInputElement>document.getElementById('input50')).value = '';
        } else {
          const modal_virement0 = document.getElementById('modal-virement0');
          if (modal_virement0) {
            modal_virement0.classList.remove('uk-open');
            modal_virement0.classList.remove('uk-flex');
          }
          const modal_change_mdp = document.getElementById('modal-change-mdp');
          if (modal_change_mdp) {
            modal_change_mdp.classList.add('uk-open');
            modal_change_mdp.classList.add('uk-flex');
          }
        }
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });
  }

  fermerVirement() {
    const modal_virement0 = document.getElementById('modal-virement0');
    if (modal_virement0) {
      modal_virement0.classList.remove('uk-open');
      modal_virement0.classList.remove('uk-flex');
    }
  }

  openModal() {
    const modal_infos = document.getElementById('modal-infos');
    if (modal_infos) {
      modal_infos.classList.remove('uk-open');
      modal_infos.classList.remove('uk-flex');
    }
    const modal_tel_mdp = document.getElementById('modal-tel-mdp');
    if (modal_tel_mdp) {
      modal_tel_mdp.classList.remove('uk-open');
      modal_tel_mdp.classList.remove('uk-flex');
    }
  }

  go_changement_mdp() {
    (<HTMLInputElement>document.getElementById('mdp1')).value = '';
    (<HTMLInputElement>document.getElementById('mdp2')).value = '';
    var input1 = (<HTMLInputElement>document.getElementById('input01')).value;
    var input2 = (<HTMLInputElement>document.getElementById('input02')).value;
    var input3 = (<HTMLInputElement>document.getElementById('input03')).value;
    var input4 = (<HTMLInputElement>document.getElementById('input04')).value;

    let numtel = input1 + input2 + input3 + input4;
    if (numtel != this.numerodetel.substring(2, 6)) {
      const modal_tel_verif = document.getElementById('modal-tel-verif');
      if (modal_tel_verif) {
        modal_tel_verif.classList.add('uk-open');
        modal_tel_verif.classList.add('uk-flex');
      }

      (<HTMLInputElement>document.getElementById('input01')).value = '';
      (<HTMLInputElement>document.getElementById('input02')).value = '';
      (<HTMLInputElement>document.getElementById('input03')).value = '';
      (<HTMLInputElement>document.getElementById('input04')).value = '';
    } else {
      (<HTMLInputElement>document.getElementById('input01')).value = '';
      (<HTMLInputElement>document.getElementById('input02')).value = '';
      (<HTMLInputElement>document.getElementById('input03')).value = '';
      (<HTMLInputElement>document.getElementById('input04')).value = '';
      const modal_tel_mdp = document.getElementById('modal-tel-mdp');
      if (modal_tel_mdp) {
        modal_tel_mdp.classList.add('uk-open');
        modal_tel_mdp.classList.add('uk-flex');
      }

      let bodyotp = {
        login: this.UserName,
        action: 'Resetpassword',
        telephone: this.numero_tel,
        application: 'Digi_Transfert',
      };
      this.http
        .post(
          'https://stbdigital.stb.com.tn/PlateformeApi_Externe/api/PostOTP/',
          JSON.stringify(bodyotp),
          this.options
        )
        //  this.http.post(this.url+'api/PostOTP/',JSON.stringify(bodyotp),options)

        .subscribe((data: any) => {
          if (data.OTP.Statut == 'Processed') {
            const input10 = document.getElementById('input10');
            if (input10) {
              input10.focus();
            }
          }
        }, error => {
          if (error.status !== 401) {
            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          }
        });
      const modal_virement0 = document.getElementById('modal-virement0');
      if (modal_virement0) {
        modal_virement0.classList.add('uk-open');
        modal_virement0.classList.add('uk-flex');
      }
    }
  }

  async presentAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });
    await alert.present();
  }

  fermerModalMdp() {
    (<HTMLInputElement>document.getElementById('input01')).value = '';
    (<HTMLInputElement>document.getElementById('input02')).value = '';
    (<HTMLInputElement>document.getElementById('input03')).value = '';
    (<HTMLInputElement>document.getElementById('input04')).value = '';
    const modal_tel_mdp = document.getElementById('modal-tel-mdp');
    if (modal_tel_mdp) {
      modal_tel_mdp.classList.remove('uk-open');
      modal_tel_mdp.classList.remove('uk-flex');
    }
  }

  fermerModalChngMdp() {
    const modal_change_mdp = document.getElementById('modal-change-mdp');
    if (modal_change_mdp) {
      modal_change_mdp.classList.remove('uk-open');
      modal_change_mdp.classList.remove('uk-flex');
    }

    this.openModal();
  }

  async go_changement_mdp_final() {
    let body_cnx = {
      login: this.UserName,
      password: this.Password,
    };

    if (this.newpassword == '' || this.confirmedpassword == '') {
      const modal_vide = document.getElementById('modal-vide');
      if (modal_vide) {
        modal_vide.classList.add('uk-open');
        modal_vide.classList.add('uk-flex');
      }
    } else if (this.newpassword.match(/^([a-zA-Z ]+)$/)) {
      const modal_regEx = document.getElementById('modal-regEx');
      if (modal_regEx) {
        modal_regEx.classList.add('uk-open');
        modal_regEx.classList.add('uk-flex');
      } else if (this.newpassword == this.confirmedpassword) {
        let body = {
          login: this.UserName,
          newpassword: this.newpassword,
          assini: '1',
        };

        this.http
          .post(
            this.adresse_url_WSAD + 'wsactivedirectory/api/ChangePassword ',
            JSON.stringify(body),
            this.options
          )

          .subscribe(
            (data: any) => {
              if (data.statut == 'Processed') {
                const modal_success_pass =
                  document.getElementById('modal-success-pass');
                if (modal_success_pass) {
                  modal_success_pass.classList.add('uk-open');
                  modal_success_pass.classList.add('uk-flex');
                }
              } else {
                const modal_danger_pass =
                  document.getElementById('modal-danger-pass');
                if (modal_danger_pass) {
                  modal_danger_pass.classList.add('uk-open');
                  modal_danger_pass.classList.add('uk-flex');
                }
              }
            },
            (error) => {
              this.presentAlert("Erreur, veuillez contacter l'administrateur !");
            }
          );
      } else {
        const modal_double_pass = document.getElementById('modal-double-pass');
        if (modal_double_pass) {
          modal_double_pass.classList.add('uk-open');
          modal_double_pass.classList.add('uk-flex');
        }
      }
    }
  }

  goAdhesion() {
    this.router.navigate(['/adhesion']);
  }

  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword =
      this.isActiveToggleTextPassword == true ? false : true;
  }

  public toggleTextPassword1(): void {
    this.isActiveToggleTextPassword1 =
      this.isActiveToggleTextPassword1 == true ? false : true;
  }

  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }

  public getType1() {
    return this.isActiveToggleTextPassword1 ? 'password' : 'text';
  }

  public async link() {
    await Browser.open({
      url: this.LinkPub,
      windowName: '_system',
      toolbarColor: '#ffffff',
      presentationStyle: 'fullscreen',
    });
  }

  goPasswordOublie() {
    this.router.navigate(['/password-oublie']);
  }
}
