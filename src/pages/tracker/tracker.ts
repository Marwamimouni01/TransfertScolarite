import {Component} from '@angular/core';
import {AlertController, LoadingController, NavController, NavParams, Platform} from '@ionic/angular';

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from "../../environments/environment";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";


declare function unescape(s: string): string;
declare function escape(s: string): string;
/**
 * Generated class for the TrackerPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-tracker',
  templateUrl: 'tracker.html',
  styleUrls: ['tracker.scss'],
})
export class TrackerPage {
  isRejected = false;
  isBenef = false;
  nbrNoeud: any;
  trackerInfo: any = [];

  date: any;
  day: any;
  hour: any;
  year: any;
  month: any;
  UETR: any;
  RefSwift: any;
  date_outstb: any;
  refNoeudstb: any;
  public platformHeight: any;
  listdate: any = [];
  listNodes: any = [];
  listOperations: any = [];
  listNoeudsSecond: any;
  NoeudSTB: any = [];
  public listNoeudsSecond1: any = [];
  listdateout: any = [];
  listdatein: any = [];
  public dateout: any;
  MntTrack: any;
  statuSTB: any;
  datein: any;
  NodesC: any = [];

  refReglement: any;
  CodeBanque: any;
  public operationCompleted: boolean = false;
  public nature_frais: any;
  public montantFinalCredite: any;
  public montantInitialDebite: any;
  public adresse_url = environment.url_mobile;
  public adresse_url_AD = environment.url_WSAD_mobile;
  longeur: any;
  val_token: any;
  token: any;
  options: any;
  constructor(public platform: Platform,
              public navCtrl: NavController,
              public navParams: NavParams,
              public http: HttpClient,
              public loadingCtrl: LoadingController,
              public router: Router,
              public alertCtrl: AlertController,
              public storageService: StorageService
  ) {
    this.adresse_url = environment.url_mobile;
    this.refReglement = localStorage.getItem("refReglement");
    this.CodeBanque = localStorage.getItem("CodeBanque");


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
        this.loadPage();
      }
    });
    this.isBenef = false;
  }

  async loadPage() {
    this.platformHeight = this.platform.height();
    if (document.getElementById('timeline')) {
      (<HTMLInputElement>(document.getElementById('timeline'))).setAttribute("style", "min-height: " + this.platformHeight + "px !important;");
    }

    this.refReglement = localStorage.getItem("refReglement");
    this.CodeBanque = localStorage.getItem("CodeBanque");

    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

    this.http.get(this.adresse_url + 'api/TrackerTransfert?ref_operation=' + this.refReglement + '&code_banque_benef=' + this.CodeBanque, this.options)
      .subscribe(async (data: any) => {
        if (data !== null) {

          this.trackerInfo = data.TrackerTransfert;
          this.listNodes = data.TrackerTransfert.list_noeuds;

          var isCompleted = false;
          for (var i = 0; i < this.listNodes.length; i++) {
            if ((this.listNodes[i].status == "OperationCompleted")) {
              isCompleted = true;
            }
            if ((this.listNodes[i].status == "OperationCompleted") || (this.listNodes[i].status == "Completed") || (this.listNodes[i].status == "Rejeté") || (this.listNodes[i].statusCode == "Annulé") || (this.listNodes[i].status == "Pending")) {
              this.NodesC.push(this.listNodes[i]);
            }
          }
          if ((!isCompleted) && (this.listNodes[this.listNodes.length - 1].libLongNoeud != (this.NodesC[this.NodesC.length - 1].libLongNoeud) && (this.listNodes[this.listNodes.length - 1].refNoeud != (this.NodesC[this.NodesC.length - 1].refNoeud)))) {
            this.NodesC.push(this.listNodes[this.listNodes.length - 1]);
          }
          this.longeur = this.NodesC.length - 1
          for (var i = 0; i < this.NodesC.length; i++) {
            if (this.NodesC[i].statusCode == '3') {
              this.isBenef = true;
            }
            if (this.NodesC[i].statusCode == '4') {
              this.isRejected = true;
            }
          }
          for (var k = 0; k < this.NodesC.length; k++) {
            if (this.NodesC[k].status == "OperationCompleted") {
              this.nbrNoeud = this.NodesC.length;
            }
            else {
              this.nbrNoeud = this.NodesC.length + 1;
            }
          }

          localStorage.setItem("nbrNoeud", this.nbrNoeud)
          localStorage.setItem("nodesc", JSON.stringify(this.NodesC));

          if (data.TrackerTransfert.nature_frais == "BEN") {
            this.nature_frais = "A la charge du bénéficiaire (BEN)";
          } else {
            if (data.TrackerTransfert.nature_frais == "OUR") {
              this.nature_frais = "A la charge de l'émetteur (OUR)";
            } else {
              this.nature_frais = "Partagés (SHA)";
            }
          }

          for (var i = 0; i < this.listNodes.length; i++) {
            var b: Boolean = this.listNodes[i].date_in.toString().includes('0001');
            if (this.listNodes[i].statusCode == 3) {
              this.operationCompleted = true;
            }
            if (this.listNodes[i].status == "Completed") {
              this.listNodes[i].status = "OK";
            } else {
              if (this.listNodes[i].status == "Unreached") {
                this.listNodes[i].status = "Banque non atteinte";
              } else {
                if (this.listNodes[i].status == "Pending") {
                  this.listNodes[i].status = "En attente";
                } else {
                  if (this.listNodes[i].status == "OperationCompleted") {
                    this.listNodes[i].status = "Compte bénéficiaire crédité";
                  } else {
                    //
                  }
                }
              }
            }
          }
          loader.dismiss();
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

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  //Lors du cryptage (setItem)
  b64_to_utf8(str: string) {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  goCompte(): void {
    this.router.navigate(['/comptes']);
  }

  goHome() {
    this.router.navigate(['/dossiers']);
  }

  goAide() {
    this.router.navigate(['/aide']);
  }

  backHome() {
    this.router.navigate(['/dossiers']);
  }
}
