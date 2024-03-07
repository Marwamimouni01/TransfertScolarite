import {Component} from '@angular/core';
import {AlertController, LoadingController, NavController, Platform} from '@ionic/angular';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from "../../environments/environment";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";

declare function unescape(s: string): string;
declare function escape(s: string): string;
/**
 * Generated class for the TransfertPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-transfert',
  templateUrl: 'transfert.html',
  styleUrls: ['transfert.scss'],
})
export class TransfertPage {

  public num_dossier: string = '';
  public nom_benef: string = '';
  public validite: string = '';
  public statut: string = '';

  public dateDossier: any;
  public montant: any;
  public devise: any;
  public devises: any;

  public negociation: any;
  public fraischarge: any;
  public motif: any;
  public numDossier: any;
  public date_dossier: any;
  public adresse_url: any;
  public mnt_sim: any;
  public VlrCours: any;
  public controleMonntant: any;
  public numcompte: any;

  public mntSejourReste: any;
  public mntInstallationReste: any;

  public numTel: string = '';
  public numTelminimized: string = '';
  public numTel_chiffre: string = '';
  public UserName: string = '';
  public otp: string = '';
  public canal: string = '';
  public canal1: string = '';
  val_token: any;
  token: any;
  options: any;
  navParams: any;
  navigation: any;
  referentiel:any;
  constructor(public navCtrl: NavController,
              public loadingCtrl: LoadingController,
              public http: HttpClient,
              public platform: Platform,
              public alerCtrl: AlertController,
              public storageService: StorageService,
              public router: Router) {

    this.navigation = this.router.getCurrentNavigation();
    if (this.navigation.extras?.state) {
      this.navParams = this.navigation.extras.state;
    }

    this.adresse_url = environment.url_mobile;
    this.UserName = localStorage.getItem("UserNameDigiTransfert") ?? '';
    this.canal = localStorage.getItem("canal") ?? '';
    this.canal1 = localStorage.getItem("canal") ?? '';
    if (this.canal1.includes('@')) {
      this.canal1 = "l'email suivant: " + this.canal1.substring(0, 3) + "***" + "@" + this.canal1.split('@')[1];
    }
    else {
      let a = this.canal1.substring(0, 2);
      let b = this.canal1.substring(6, this.canal1.length);

      this.canal1 = "le téléphone suivant: " + a + "***" + b;
    }

    this.num_dossier = this.navParams.num_dossier;
    this.nom_benef = this.navParams.nom_benef;
    this.validite = this.navParams.validite;
    this.statut = this.navParams.statut;
    this.date_dossier = this.navParams.date_dossier;
    // this.dateDossier = this.navParams.dateDossier;

    this.numTel = localStorage.getItem("numTel") ?? '';
    this.numTelminimized = localStorage.getItem("numTelminimized") ?? '';
    this.numTel_chiffre = this.numTel.substring(0, 2) + " **** " + this.numTel.substring(6);
    this.devises = "TND";
    this.negociation = "N";
    this.fraischarge = "SHA";
    this.motif = "S";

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

  backHome() {
    this.router.navigate(['/dossiers']);
  }

  goHome() {
    this.router.navigate(['/dossiers']);
  }

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  fermerPaiement() {
    document.getElementById("modal-confirm-transfert")?.classList.remove("uk-open");
    document.getElementById("modal-confirm-transfert")?.classList.remove("uk-flex");
    (<HTMLInputElement>document.getElementById("input0101")).value = "";
    (<HTMLInputElement>document.getElementById("input0202")).value = "";
    (<HTMLInputElement>document.getElementById("input0303")).value = "";
    (<HTMLInputElement>document.getElementById("input0404")).value = "";
  }

  closeModalContreValeur() {
    (<HTMLInputElement>document.getElementById("mntDevise")).innerHTML = "";
    (<HTMLInputElement>document.getElementById("mntCntreVlr")).innerHTML = "";
    (<HTMLInputElement>document.getElementById("VlrCours")).innerHTML = "";
    document.getElementById("modal-contre-valeur")?.classList.remove("uk-open");
    document.getElementById("modal-contre-valeur")?.classList.remove("uk-flex");

  }

  goPaiementValidationTel() {
    (<HTMLInputElement>document.getElementById("input1")).value = "";
    (<HTMLInputElement>document.getElementById("input2")).value = "";
    (<HTMLInputElement>document.getElementById("input3")).value = "";
    (<HTMLInputElement>document.getElementById("input4")).value = "";
    (<HTMLInputElement>document.getElementById("input5")).value = "";
    this.closeModalContreValeur();

    let bodyotp = {
      "login": this.UserName,
      "action": "InitiationVirementScolarite",
      "canal": this.canal,
      "application": "DigiTransfert"
    }

    this.http.post(this.adresse_url + 'api/PostOTPMail/', JSON.stringify(bodyotp), this.options)
      .subscribe((data: any) => {
        if (data.OTP.Statut == "Processed") {
          (<HTMLInputElement>document.getElementById('input1')).focus();
        }//fin If
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });

    document.getElementById("modal-virement")?.classList.add("uk-open");
    document.getElementById("modal-virement")?.classList.add("uk-flex");
  }

  go_virement_final() {
    var input1 = (<HTMLInputElement>document.getElementById("input1")).value;
    var input2 = (<HTMLInputElement>document.getElementById("input2")).value;
    var input3 = (<HTMLInputElement>document.getElementById("input3")).value;
    var input4 = (<HTMLInputElement>document.getElementById("input4")).value;
    var input5 = (<HTMLInputElement>document.getElementById("input5")).value;

    this.otp = input1 + input2 + input3 + input4 + input5;
    let bodyfindotp = {
      "login": this.UserName,
      "action": "InitiationVirementScolarite",
      "otp": this.otp
    }

    this.http.post(this.adresse_url + 'api/GetOTP/', JSON.stringify(bodyfindotp), this.options)
      .subscribe((data: any) => {
        if (data.OTP.Statut == "Denied") {
          (<HTMLInputElement>document.getElementById("input1")).value = "";
          (<HTMLInputElement>document.getElementById("input2")).value = "";
          (<HTMLInputElement>document.getElementById("input3")).value = "";
          (<HTMLInputElement>document.getElementById("input4")).value = "";
          (<HTMLInputElement>document.getElementById("input5")).value = "";
          document.getElementById("modal-tel")?.classList.add("uk-open");
          document.getElementById("modal-tel")?.classList.add("uk-flex");
        }
        else {
          document.getElementById("modal-virement")?.classList.remove("uk-open");
          document.getElementById("modal-virement")?.classList.remove("uk-flex");
          this.goPaiement();
        }
      }, error => {
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });
  }

  fermerVirement() {
    document.getElementById("modal-virement")?.classList.remove("uk-open");
    document.getElementById("modal-virement")?.classList.remove("uk-flex");
  }
  async GoAvantPaiement() {
    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

    if (this.num_dossier == null || this.date_dossier == null || this.montant == null || this.motif == null || this.num_dossier == '' || this.date_dossier == '' || this.montant == '' || this.motif == '' || this.devises == '') {
      loader.dismiss();
      this.presentAlert("Veuillez remplir tous les champs requis.");
    } else {
      this.http.get(this.adresse_url + 'api/SimulateurTransfert/' + this.montant + '/' + this.devises, this.options)
        .subscribe((data: any) => {
          loader.dismiss();
          this.mnt_sim = data.MONTANT;
          this.VlrCours = data.Cours_Change;
          (<HTMLInputElement>document.getElementById("mntDevise")).innerHTML = this.montant + "&nbsp;&nbsp;" + this.devises;
          (<HTMLInputElement>document.getElementById("mntCntreVlr")).innerHTML = this.mnt_sim.toFixed(3) + "&nbsp;&nbsp;TND";
          (<HTMLInputElement>document.getElementById("VlrCours")).innerHTML = this.VlrCours;
          document.getElementById("modal-contre-valeur")?.classList.add("uk-open");
          document.getElementById("modal-contre-valeur")?.classList.add("uk-flex");
        }, error => {
          if (error.status !== 401) {
            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          }
          loader.dismiss();
        });
    }
  }

  go_paiement_final() {
    var numero_tel = localStorage.getItem('numTel');
    this.numTelminimized = localStorage.getItem("numtelminimized") ?? '';

    var input1 = (<HTMLInputElement>document.getElementById("input0101")).value;
    var input2 = (<HTMLInputElement>document.getElementById("input0202")).value;
    var input3 = (<HTMLInputElement>document.getElementById("input0303")).value;
    var input4 = (<HTMLInputElement>document.getElementById("input0404")).value;

    let numtel = input1 + input2 + input3 + input4;
    if (numtel != this.numTelminimized) {
      document.getElementById("modal-tel0")?.classList.add("uk-open");
      document.getElementById("modal-tel0")?.classList.add("uk-flex");
      (<HTMLInputElement>document.getElementById("input0101")).value = "";
      (<HTMLInputElement>document.getElementById("input0202")).value = "";
      (<HTMLInputElement>document.getElementById("input0303")).value = "";
      (<HTMLInputElement>document.getElementById("input0404")).value = "";
    }
    else {
      (<HTMLInputElement>document.getElementById("input0101")).value = "";
      (<HTMLInputElement>document.getElementById("input0202")).value = "";
      (<HTMLInputElement>document.getElementById("input0303")).value = "";
      (<HTMLInputElement>document.getElementById("input0404")).value = "";
      document.getElementById("modal-confirm-transfert")?.classList.remove("uk-open");
      document.getElementById("modal-confirm-transfert")?.classList.remove("uk-flex");
      this.goPaiement();
    }
  }


  async presentAlert(message: string) {
    const alert = await this.alerCtrl.create({
      header: '',
      subHeader: message,
      buttons: ['Retour']
    });
    await alert.present();
  }

  async goPaiement() {
    this.mntSejourReste = localStorage.getItem("mntSejourReste");
    this.mntInstallationReste = localStorage.getItem("mntInstallationReste");

    (<HTMLInputElement>document.getElementById("mntDevise")).innerHTML = "";

    (<HTMLInputElement>document.getElementById("mntCntreVlr")).innerHTML = "";
    (<HTMLInputElement>document.getElementById("VlrCours")).innerHTML = "";
    document.getElementById("modal-contre-valeur")?.classList.remove("uk-open");
    document.getElementById("modal-contre-valeur")?.classList.remove("uk-flex");

    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();
    if (this.montant == undefined || this.motif == undefined || this.montant == undefined || this.num_dossier == undefined || this.date_dossier == undefined || this.montant == undefined || this.motif == undefined || this.num_dossier == '' || this.date_dossier == '' || this.montant == '' || this.motif == '' || this.devises == '') {
      loader.dismiss();
      this.presentAlert("Veuillez remplir tous les champs requis.");

    } else {
      this.http.get(this.adresse_url + 'api/SimulateurTransfert/' + this.montant + '/' + this.devises, this.options)
        .subscribe((data: any) => {
          this.mnt_sim = data.MONTANT;

          this.numcompte = localStorage.getItem("numcompte");
          let body = {
            "cryptedCpt": this.numcompte
          }

          this.http.post(this.adresse_url + 'api/SoldeAutoriseTransfert', JSON.stringify(body), this.options)
            .subscribe((data: any) => {
              this.controleMonntant = +data.solde_autorisee;
              loader.dismiss();

              if (+this.mnt_sim < 500) {
                this.presentAlert("Le montant minimal de transfert est de 500 TND.");
              }
              else if (+this.controleMonntant < +this.mnt_sim) {
                this.presentAlert("Dépassement du côté autorisée");
              }

              else if (+this.mntInstallationReste < +this.mnt_sim && this.motif == 'I') {
                this.presentAlert("Droit épuisé pour frais d'installation! Veuillez effectuer l'opération sur frais de séjour.");
              }
              else if (+this.mntSejourReste < +this.mnt_sim && this.motif == 'S') {
                this.presentAlert("Droit épuisé ! Accord Banque Centrale à solliciter.");
              }

              else {

                if (this.motif == 'E') {
                  this.presentAlert("Pour l'étude, il faut aller vers l'agence pour déposer les documents nécessaires.");
                }
                else {
                  this.platform.ready().then(() => {
                    this.goPaiementValidationTel();
                  });
                }
              }
            });
        }, error => {
          if (error.status !== 401) {
            this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          }
          loader.dismiss();
        });
    }
  }


  async transfert()
  {

    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();


    var input1 = (<HTMLInputElement>document.getElementById("input1")).value;
    var input2 = (<HTMLInputElement>document.getElementById("input2")).value;
    var input3 = (<HTMLInputElement>document.getElementById("input3")).value;
    var input4 = (<HTMLInputElement>document.getElementById("input4")).value;
    var input5 = (<HTMLInputElement>document.getElementById("input5")).value;

    this.otp = input1 + input2 + input3 + input4 + input5;


    this.referentiel=localStorage.getItem("referentiel")


    let body = {
      "NUM_DOSSIER": this.num_dossier,
      "DATE_DOSSIER": this.date_dossier,
      "CODE_DEVISE": "788",
      "MNT_DEVISE": this.mnt_sim,
      "MOTIF_PAIEMENT": this.motif,
      "FRAIS_CHARGE": this.fraischarge,
      "NEGOC_O_N": this.negociation,
      "tiers":this.referentiel,
      "login":this.UserName,
      "otp":this.otp,
      "action":"InitiationVirementScolarite"
    }

    this.http.post(this.adresse_url + 'api/InitiationVirementSco', JSON.stringify(body), this.options)
      .subscribe((data: any) => {
        
        if (data.Status == "Otp non valide"){
          (<HTMLInputElement>document.getElementById("input1")).value = "";
          (<HTMLInputElement>document.getElementById("input2")).value = "";
          (<HTMLInputElement>document.getElementById("input3")).value = "";
          (<HTMLInputElement>document.getElementById("input4")).value = "";
          (<HTMLInputElement>document.getElementById("input5")).value = "";

          this.presentAlert("Otp non valide !");
        }
        else if(data.Status === "1") {
          this.fermerVirement();

          this.presentAlert("Opération de transfert a été effectuée avec succès !");
          this.router.navigate(['/dossiers']);
        }
        else if (data.Status === '-1') {
          this.fermerVirement();
          this.presentAlert("Vous n'avez pas le droit pour effectuer ce transfert !");
        }
        else if (data.Status === '3') {
          this.fermerVirement();
          this.presentAlert("Vous avez déjà effectué un transfert !");
        }
        else if (data.Status === '0') {
          this.fermerVirement();
          this.presentAlert("Droit épuisé ! Accord Banque Centrale à solliciter"); //Le montant mentionné dépasse le montant autorisé
        }
        else {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
          this.fermerVirement();
        }
        loader.dismiss();

      }, error => {
        loader.dismiss();
        this.fermerVirement();
        
        if (error.status !== 401) {
          this.presentAlert("Erreur, veuillez contacter l'administrateur !");
        }
      });
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }
}
