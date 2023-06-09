import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import {NavController, LoadingController, Platform, MenuController, AlertController} from '@ionic/angular';
import { Location } from '@angular/common';
import {StorageService} from "../../services/storage.service";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../environments/environment";

interface Mvt {
  Libelle: string;
  Montant: string;
  Date_Operation: string;
  Signe: string;
  Devise: string;
}

@Component({
  selector: 'app-extrait',
  templateUrl: './extrait.page.html',
  styleUrls: ['./extrait.page.scss'],
})
export class ExtraitPage implements OnInit {
  private backButtonSubscription!: Subscription;
  public rib: any;
  public mvts: Mvt[] = [];

  public adresse_url: any = this;
  public adresse_url_AD: any = this;
  val_token: any;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private navCtrl: NavController,
    public platform: Platform,
    private location: Location,
    private alertCtrl: AlertController,
    private storage: StorageService,
    public loadingCtrl: LoadingController,
    private http: HttpClient,
  ) {
    this.adresse_url_AD = environment.url_WSAD_desktop;
    this.adresse_url = environment.url_desktop;
    this.rib = history.state.RIB;

    this.getExtrait()
  }

  async  getExtrait() {
    let loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …"

    });
    this.val_token =this.utf8_to_b64( localStorage.getItem("token"))
    loader.present();


    const headers = new HttpHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT',
      Accept: 'application/json',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + this.val_token,
    });
    const options = { headers: headers };
    let body = {
      "cryptedRIB":this.rib

    }
    this.http.post(this.adresse_url+'/my/banks/10/accounts/MouvementsComptes',JSON.stringify(body),options)
      .subscribe((data: any) => {
        loader.dismiss();
        this.mvts = data.mouvements;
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
    if (bytes.length % 2 !== 0) {
      // If byte length is not a multiple of 2, add a padding byte
      const paddedBytes = new Uint8Array(bytes.length + 1);
      paddedBytes.set(bytes);
      return String.fromCharCode(...new Uint16Array(paddedBytes.buffer));
    } else {
      return String.fromCharCode(...new Uint16Array(bytes.buffer));
    }
  }

  ngOnInit() {
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras.state as { RIB: any };
  }

  goPopup(
    Libelle_Operation: string,
    Montant: string,
    date_1: string,
    signe: string,
    devise: string
  ) {
    let canal_ope = document.getElementById('canal_ope');
    if (canal_ope) {
      canal_ope.innerHTML = Libelle_Operation.split(' ', 1)[0];
    }

    let lib_ope = document.getElementById('lib_ope');
    if (lib_ope) {
      lib_ope.innerHTML = '';
      lib_ope.innerHTML =
        "<span style='font-size: 10px! important' >" +
        Libelle_Operation.replace('FAV COMPTE TENU', ' ') +
        '</span>';
    }

    if (signe == 'Credit') {
      let montant_ope = document.getElementById('montant_ope');
      if (montant_ope) {
        montant_ope.style.color = '#17c135';
        montant_ope.innerHTML =
          "<span style='font-size: 10px! important' >" +
          Montant.replace(',', '.') +
          ' ' +
          devise +
          '</span>';
      }
    } else {
      let montant_ope = document.getElementById('montant_ope');
      if (montant_ope) {
        montant_ope.style.color = 'red';
        montant_ope.innerHTML =
          "<span style='font-size: 10px! important' >" +
          Montant.replace(',', '.') +
          ' ' +
          devise +
          '</span>';
      }
    }
    let date_ope = document.getElementById('date_ope');
    if (date_ope) {
      date_ope.innerHTML =
        "<span style='font-size: 10px! important'>" +
        date_1.replace('/', '-').replace('/', '-') +
        '</span>';
    }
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

  backHome() {
    this.location.back();
  }

  goAide(): void {
    this.router.navigate(['/aide']);
  }
}
