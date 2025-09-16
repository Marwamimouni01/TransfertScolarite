import {Component} from '@angular/core';
import {AlertController, LoadingController, NavController, NavParams, Platform} from '@ionic/angular';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {StorageService} from "../../services/storage.service";
import {environment} from "../../environments/environment";
import {Router} from "@angular/router";

import { map } from 'rxjs';
import { Console } from 'console';
declare function unescape(s: string): string;
declare function escape(s: string): string;
declare var UIkit: any;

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
  providers: [NavParams],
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
  showSuccessModal = false;
  isPasswordValid: boolean = false;
  isActiveToggleTextPassword: Boolean = true;
  isActiveToggleTextPassword1: Boolean = true;
  isActiveToggleTextPassword2: Boolean = true;
  val_token: any;
  token: any;
  longeur:any;
  loginpwd:any;
  showdangerPassModal=false;
  showVideModal=false;
  showRegExModal=false;
  showDoubleModal=false;
  public password: string = "";

  public passwordConfirm: string = "";


  response: any

  // pattern Mot de passe

  Digital = false;
  LowerCase = false;
  UpperCase = false;
  Special = false;
  isValid = false;
  length = false;
  contains = true;
 
  constructor(public platform: Platform,
              public navCtrl: NavController,
              public router: Router,
              public navParams: NavParams,
              public http: HttpClient,
              public alerCtrl: AlertController,
              public storageService: StorageService,
              public loadingController: LoadingController) {
         
       this.loginpwd=localStorage.getItem("loginpwd");
    this.login = navParams.get('login');
    this.oldpassword = navParams.get('oldpassword');
    this.newpassword = navParams.get('newpassword');
    this.confirmedpassword = navParams.get('confirmedpassword');

    if (this.platform.is('desktop')) {
      this.adresse_url=environment.url_desktop;
      this.adresse_url_AD=environment.url_WSAD_desktop;
    }
    else {
      this.adresse_url_AD = environment.url_WSAD_mobile;
      this.adresse_url = environment.url_mobile;
    }

    this.storageService.read('username').then((userName: any) => {
      if (userName.value) {
        this.UserName = userName.value;
      }
    });


  /////////////////////////////////////////////////////
this.LongeurPassword();
  }

  LongeurPassword(){
   var token1 = localStorage.getItem('token');

if (token1 && token1.length !== 0) {
    this.token = this.utf8_to_b64__(token1);
}

 const headers = new HttpHeaders({
      'content-type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT',
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: 'Bearer ' + this.token,
    });
    const options = { headers: headers };
    this.http
      .get(
        this.adresse_url +
          'api/StbDirectParam?id=PWD_MIN_LENGTH' ,
         
        options
      )
      .pipe(map((res: any) => res))
      .subscribe((data) => {

this.longeur=data.StbDirectParams.ParamValue
        console.log(data)
      });
}
  public  go_Modification() {

    //var  token1=localStorage.getItem('token');
    if (this.token !== null) {
    
    //console.log(this.utf8_to_b64(token1));
  
    //this.token=this.utf8_to_b64(token1);
    //this.storageService.read('token').then((token: any) => {
       
      // if (token.value) {
      //   this.val_token = this.utf8_to_b64(token.value);
      //   this.token = token.value;

        this.storageService.read('password').then((password: any) => {
          console.log('password : ',password.value)
          var pwd=localStorage.getItem("pwd");

const specialChars = "#?!@$%^&*\\-+";
const regex = new RegExp(
  `^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[${specialChars}]).{${this.longeur},}$`);

          if (pwd) {
            //  this.storage.get('token').then((val_token) => {
            this.newpassword=this.password;
            this.confirmedpassword=this.passwordConfirm;
            if (this.newpassword === undefined || this.oldpassword === undefined || this.oldpassword === null || this.newpassword === null || this.confirmedpassword === null || this.oldpassword === "" || this.newpassword === "" || this.confirmedpassword === "") {
              // document.getElementById("modal-vide")?.classList.add("uk-open");
              // document.getElementById("modal-vide")?.classList.add("uk-flex");

             this.showVideModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-vide');
                          modal.show();
                        }, 0);

            } else if (!this.newpassword.match(regex)) {

              this.showRegExModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-regEx');
                          modal.show();
                        }, 0);
              // document.getElementById("modal-regEx")?.classList.add("uk-open");
              // document.getElementById("modal-regEx")?.classList.add("uk-flex");
            } else if (this.newpassword != this.confirmedpassword) {
                  this.showDoubleModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-double-pass');
                          modal.show();
                        }, 0);
              // document.getElementById("modal-double-pass")?.classList.add("uk-open");
              // document.getElementById("modal-double-pass")?.classList.add("uk-flex");
            } else if(this.oldpassword !== pwd) {
              this.showdangerPassModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-danger-pass');
                          modal.show();
                        }, 0);
              //document.getElementById("modal-danger-pass")?.classList.add("uk-open");
              //document.getElementById("modal-danger-pass")?.classList.add("uk-flex");
            } else if (this.newpassword == this.confirmedpassword) {

              const headers = new HttpHeaders({
                Accept: "application/json",
                "Access-Control-Allow-Headers": "Content-Type,Authorization",
                "Content-Type": "application/json",
                Authorization: "Bearer " + this.token,
              });

              const options = { headers: headers };

              let body_cnx = {
                "login": this.loginpwd,
                "password": this.oldpassword
              }


              this.http.post(this.adresse_url_AD + '/WSactivedirectory/api/Authentication', JSON.stringify(body_cnx), options)

                .subscribe(async (data: any) => {

                  this.authorizationCode = data.authorizationCode;

                  if (data.statut == "True") {
                    if (this.newpassword == this.confirmedpassword) {
                      let body = {
                        "login": this.loginpwd,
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
                        cssClass: ' my-custom-class-loader'

                      });
                      loader.present();

                      this.http.post(this.adresse_url_AD + 'wsactivedirectory/api/ChangePassword ', JSON.stringify(body), options)
                        .subscribe((data: any) => {
                          if (data.statut == 'Processed') {
                            loader.dismiss();
                            // document.getElementById("modal-success-pass")?.classList.add("uk-open");
                            // document.getElementById("modal-success-pass")?.classList.add("uk-flex");
                              this.showSuccessModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-success-pass');
                          modal.show();
                        }, 0);
                            this.newpassword="";
                            this.confirmedpassword="";
                            this.oldpassword="";
                          } else {
                            loader.dismiss();
                            // document.getElementById("modal-regEx")?.classList.add("uk-open");
                            // document.getElementById("modal-regEx")?.classList.add("uk-flex");

                            
              this.showRegExModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-regEx');
                          modal.show();
                        }, 0);
                          }
                        }, error => {
                          if (error.status !== 401) {
                            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                          }
                          loader.dismiss();
                        });
                    }
                    else {
                      // document.getElementById("modal-double-pass")?.classList.add("uk-open");
                      // document.getElementById("modal-double-pass")?.classList.add("uk-flex");

                      this.showDoubleModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-double-pass');
                          modal.show();
                        }, 0);

                      
                    }
                  }
                  else {

                    // document.getElementById("modal-danger-pass")?.classList.add("uk-open");
                    // document.getElementById("modal-danger-pass")?.classList.add("uk-flex");

                           this.showdangerPassModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-danger-pass');
                          modal.show();
                        }, 0);
                  }
                }, error => {
                  if (error.status !== 401) {
                    this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                  }
                });
            }
            // });
          }
          else{
            this.showdangerPassModal = true;
                              setTimeout(() => {
                          const modal = UIkit.modal('#modal-danger-pass');
                          modal.show();
                        }, 0);
          }
        });


      }
   // });
  }



  async presentAlert(message: string) {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });

    await alert.present();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad PasswordPage');

     const headers = new HttpHeaders({
          'content-type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT',
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: 'Bearer ' + this.token,
        });
        const options = { headers: headers };
        this.http
          .get(
            this.adresse_url +
              'api/StbDirectParam?id=PWD_MIN_LENGTH' ,
             
            options
          )
          .pipe(map((res: any) => res))
          .subscribe((data:any) => {
    
    this.longeur=data.StbDirectParams.ParamValue
            console.log(data)
          });



 this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64__(token.value);
        this.token = token.value;

       const headers = new HttpHeaders({
          'content-type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT',
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: 'Bearer ' + this.token,
        });
        const options = { headers: headers };
        this.http
          .get(
            this.adresse_url +
              'api/StbDirectParam?id=PWD_MIN_LENGTH' ,
             
            options
          )
          .pipe(map((res: any) => res))
          .subscribe((data) => {
    
            this.longeur=data.StbDirectParams.ParamValue
            console.log(data)
          });
       
      }
    });
          
  
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  utf8_to_b64__(encoded: any) {
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return String.fromCharCode(...new Uint16Array(bytes.buffer));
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
    this.router.navigate(['/home']);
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



  test1() {
    console.log('..........',this.login)
    var expDig = /[0-9]{1}/;          // should contain at least one digit
    var expLower = /[a-z]{1}/;          // should contain at least one lower case
    var expUpper = /[A-Z]{1}/;          // should contain at least one upper case
    var expSpe = /[$@$!%*?#&+-]{1}/;   // should contain at least one special caracter
    if (!expDig.test(this.password)) {
      //console.log("pattern not wright Digital")
      this.Digital = false;
    }
    else {
      //console.log("pattern wright  Digital")
      this.Digital = true;
    }
    if (!expLower.test(this.password)) {
      //console.log("pattern not wright LowerCase")
      this.LowerCase = false;
    }
    else {
      //console.log("pattern wright LowerCase")
      this.LowerCase = true;
    }
    if (!expUpper.test(this.password)) {
      //console.log("pattern not wright UpperCase")
      this.UpperCase = false;

    }
    else {
      //console.log("pattern wright UpperCase")
      this.UpperCase = true;
    }
    if (!expSpe.test(this.password)) {
      //console.log("pattern not wright Special")       
      this.Special = false;
    }
    else {
      //console.log("pattern wright Special")
      this.Special = true;
    }
    if (this.password.length < this.longeur) {
      //console.log("pattern not wright Length")
      this.length = false;
    }
    else {
      //console.log("pattern wright Length")
      this.length = true;
    }
    if (this.password.toUpperCase().includes(this.loginpwd.toUpperCase())) {
      this.contains = true
    }
    else {
      this.contains = false

    }

  }

  test(): void {
  console.log('..........', this.login);

  const expDig = /\d/;                     // Au moins un chiffre
  const expLower = /[a-z]/;                // Au moins une minuscule
  const expUpper = /[A-Z]/;                // Au moins une majuscule
  const expSpe = /[$@!%*?#&+\-]/;          // Au moins un caractère spécial

  const password = this.password || '';
  const username = this.UserName || '';

  this.Digital     = expDig.test(password);
  this.LowerCase   = expLower.test(password);
  this.UpperCase   = expUpper.test(password);
  this.Special     = expSpe.test(password);
  this.length      = password.length >= this.longeur;
  this.contains    = password.toUpperCase().includes(this.loginpwd.toUpperCase());

  this.isPasswordValid =
    this.Digital &&
    this.LowerCase &&
    this.UpperCase &&
    this.Special &&
    this.length &&
    !this.contains; // contient le login = sécurité faible
}

}
