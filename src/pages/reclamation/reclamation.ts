import {Component} from '@angular/core';
import {AlertController, LoadingController, MenuController, NavController, NavParams, Platform} from '@ionic/angular';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {StorageService} from "../../services/storage.service";
import {ActivatedRoute, Router} from "@angular/router";


declare function unescape(s:string): string;
declare function escape(s:string): string;
/**
* Generated class for the ReclamationPage page.
*
* See https://ionicframework.com/docs/components/#navigation for more info on
* Ionic pages and navigation.
*/

@Component({
  selector: 'page-reclamation',
  templateUrl: 'reclamation.html',
  styleUrls: ['reclamation.scss'],
})
export class ReclamationPage {

  public  reclamation = {
    email:'',
    objet:'',
    username:'',
    type:'',
    contenu:''
  };

  public adresse_url: any;
  val_token:any;
  token:any;
  options:any
  UserName: string = ""
  adresse_url_WSAD = environment.url_WSAD_mobile;
  numTel: string = "";
  clientId: any;
  comptes:any=[];
  NomPrenom: any;
  rib_beneficiaire: string = "";
  comptes1:any=[];
  dossiers:any=[];
  numCompte: any;
  newdossiers:any=[];

  constructor(private platform:Platform,
              private route: ActivatedRoute,
              public http: HttpClient,
              public loadingCtrl: LoadingController,
              public alertCtrl: AlertController,
              public navCtrl: NavController,
              public menuCtrl: MenuController,
              public navParams: NavParams,
              public router: Router,
              public storageService: StorageService) {

    this.platform.ready().then(() => {
      this.storageService.read('username').then((val) => {
        if (val.value) {
          this.reclamation.username=val.value;

          this.adresse_url_WSAD = environment.url_WSAD_mobile;
          this.UserName=val.value;
          this.numTel=localStorage.getItem("numtel") !=null ? localStorage.getItem("numtel")! : '';

          let body= {
            "login" : val.value,
          }
          this.http.post(this.adresse_url_WSAD + "/WSActiveDirectory/api/LoginEncrypted",JSON.stringify(body), this.options)

            .subscribe((data: any) => {
              this.clientId = data.referentiel;
              this.numCompte = data.Compte_principale;
              let body1= {
                "cryptedCpt" : this.numCompte,
              }
              this.http.post(this.adresse_url+"comptes/dossierScolarite_cryptedData",JSON.stringify(body1), this.options)
                .subscribe((data: any) => {
                  this.dossiers = data.dossiers_scolarite;
                  this.newdossiers = [];
                  for (var i=0;i<this.dossiers.length;i++){
                    if(this.dossiers[i].ETAT_DOSSIER=='S')
                    {
                      this.newdossiers.push(this.dossiers[i]);
                    }
                  }
                }, error => {
                  if (error.status !== 401) {
                    this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                  }
                });
            }, error => {
              if (error.status !== 401) {
                this.presentAlert("Erreur, veuillez contacter l'administrateur !");
              }
            });
        }
      });

      if (this.platform.is('desktop')) {
        this.adresse_url = environment.url_desktop;
      }
      else {
        this.adresse_url = environment.url_mobile;
      }
    });

    this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64(token.value);
        this.token = token.value;
        const headers = new HttpHeaders({
          Accept: "application/json",
          "Access-Control-Allow-Headers": "Content-Type,Authorization",
          "Content-Type": "application/json",
          Authorization: "Bearer " + this.token,
        });

        this.options = { headers: headers };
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

  async sendReclamation()
  {
    let loader = await this.loadingCtrl.create({
      message: "Envoi en cours  …"
    });
    loader.present();

    let body1 = {

      "inquirySource":"Client",
      "inquiryType":"CANAL DIGITAL",
      "accountContract":this.rib_beneficiaire.substring(0,13),
      "inquiryDescription" : this.reclamation.type + ":"+ " "+this.reclamation.contenu
    }
    this.http.post('https://stbdigital.stb.com.tn/PlateformeApi_Externe/api/createInquiry',JSON.stringify(body1), this.options)

      .subscribe((data: any) => {
        loader.dismiss();

        if (data.Reclamations==null){
          this.presentAlert('Votre réclamation n\'a pas été prise en compte !');
          this.router.navigate(['/reclamation']);
        }

        else if (data.Reclamations.Status === "Processed")
        {
          this.presentAlert('Votre réclamation a bien été prise en compte !');
          this.router.navigate(['/dossiers']);
        }
        else
        {
          this.presentAlert('Votre réclamation n\'a pas été prise en compte !');
          this.router.navigate(['/reclamation']);
        }
      }, error => {
          if (error.status !== 401) {
            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          }
          loader.dismiss();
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

  async presentAlertPriseEnCompte() {
    let alert = await this.alertCtrl.create({
      cssClass: 'alertCustomCss alert-title',
      header: 'Réclamation',
      message: 'Votre réclamation a bien été prise en compte !',
      buttons: ['Fermer']
    });
    await alert.present();
  }

  async presentAlertNonPriseEnCompte() {
    let alert = await this.alertCtrl.create({
      cssClass: 'alertCustomCss',
      header: 'Réclamation',
      message: "Votre réclamation n'a pas été prise en compte !",
      buttons: ['Fermer']
    });
    await alert.present();
  }

  getCurrentRoute() {
    return this.route.snapshot.routeConfig?.path;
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

  goReclamation(){
    this.router.navigate(['/reclamation']);
  }

  goDepenses() {
    this.router.navigate(['/depenses']);
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }
}
