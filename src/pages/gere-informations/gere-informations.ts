import {Component} from '@angular/core';
import {AlertController, LoadingController, MenuController, NavController, NavParams} from '@ionic/angular';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Storage} from '@ionic/storage';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {DataService} from "./countries";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";


declare function unescape(s: string): string;
declare function escape(s: string): string;
/**
 * Generated class for the GereInformationsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-gere-informations',
  templateUrl: 'gere-informations.html',
  styleUrls: ['gere-informations.scss'],

})
export class GereInformationsPage {
  public nom: any;
  public mobiletn: any;
  public mobile1: any;
  public profession: any;
  public email: any;
  Societe: any;
  Emailpro: any = "";
  public selectedItems: any;
  countrycode = "Pays";
  referentiel;
  Compte_principale;
  public FormDonneesEnvoie: FormGroup;
  selectedValue = "code";
  email1;
  public countries: any[] = [];
  public finalCountries: any[] = [];
  valeur: string = "Code";
  token = ""
  val_token: any;
  constructor(private http: HttpClient,
              public navCtrl: NavController,
              public formBuilder: FormBuilder,
              public navParams: NavParams,
              private storage: Storage,
              private loadingCtrl: LoadingController,
              private dataService: DataService,
              private storageService: StorageService,
              private router: Router,
              private alertCtrl: AlertController,
              private menuCtrl: MenuController) {
    this.countries = this.dataService.countries;

    for (var i = 0; i < this.countries.length; i++) {

      if (this.countries[i].dial_code == "" || (this.countries[i].dial_code == null)) {

      }
      else {
        this.finalCountries.push(this.countries[i]);
      }
    }
    this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64(token.value);
        this.token = token.value;
      }
    });
    this.FormDonneesEnvoie = formBuilder.group({
      countrycode: ['', [Validators.required]],
      mobile1: ['', [Validators.required]],
      Societe: [''],
      profession: [''],
      selectedItems: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      Emailpro: ['', [Validators.required, Validators.email]],
    });

    this.nom = localStorage.getItem("nom");

    this.mobiletn = localStorage.getItem("mobiletn");

    this.email = localStorage.getItem("email");

    this.FormDonneesEnvoie.get("email")?.setValue(localStorage.getItem("email"))
    if (this.email.includes('@')) {
      this.email1 = this.email.substring(0, 3) + "***" + "@" + this.email.split('@')[1];
    }
    this.referentiel = localStorage.getItem("referentiel")
    this.Compte_principale = localStorage.getItem("Compte_principale")
  }


  public modelChange(str: any): void {
    this.Emailpro = str.target.value;
  }

  async sendemail() {

    this.mobile1 = this.FormDonneesEnvoie.get("mobile1")?.value;
    this.email = this.FormDonneesEnvoie.get("email")?.value;
    this.Emailpro = this.FormDonneesEnvoie.get("Emailpro")?.value
    this.profession = this.FormDonneesEnvoie.get("profession")?.value;
    this.Societe = this.FormDonneesEnvoie.get("Societe")?.value
    this.selectedItems = this.FormDonneesEnvoie.get("selectedItems")?.value;
    this.countrycode = this.FormDonneesEnvoie.get("countrycode")?.value;


    this.mobile1 = this.countrycode + this.mobile1;
    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

    const headers = new HttpHeaders({
      Accept: "application/json",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
      "Content-Type": "application/json",
      Authorization: "Bearer " + this.token,
    });

    const options = { headers: headers };

    let body = {
      'Referentiel': this.referentiel,
      'Flag': '4',
      "Mail": this.email,
      "Compte": this.Compte_principale,
      "MobilePro": this.mobile1,
      "MailPro": this.Emailpro,
      "Fonction": this.profession,
      "Societe": this.Societe,
      "CanalOtp": this.selectedItems,
    }

    this.http.post('https://stbdigital.stb.com.tn/PlateformeApi_Externe/api/DemandeValidationDigital/', JSON.stringify(body), options)

      .subscribe(data => {
        loader.dismiss();

        (<HTMLInputElement>document.getElementById("mobile1")).value = "";

        (<HTMLInputElement>document.getElementById("email")).value = "";
        (<HTMLInputElement>document.getElementById("Emailpro")).value = "";
        (<HTMLInputElement>document.getElementById("profession")).value = "";
        (<HTMLInputElement>document.getElementById("Societe")).value = "";

        this.countrycode = "";
        this.selectedItems = null;
        document.getElementById("modal-Mail")?.classList.add("uk-open");
        document.getElementById("modal-Mail")?.classList.add("uk-flex");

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

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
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

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }

  isInputInvalid(formName: string): boolean {
    const formControl = this.FormDonneesEnvoie.get(formName);
    if (formControl !== null) {
      return formControl?.touched && !formControl?.valid;
    }
    return true;
  }
}
