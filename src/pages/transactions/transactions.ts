import {Component} from '@angular/core';
import {AlertController, LoadingController, ModalController, NavController} from '@ionic/angular';

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from "../../environments/environment";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";
import {Directory, Filesystem} from "@capacitor/filesystem";
import {FileOpener} from '@ionic-native/file-opener/ngx';
import {FileTransfer,} from '@ionic-native/file-transfer/ngx';
import {File} from '@ionic-native/file/ngx';

declare function unescape(s: string): string;
declare function escape(s: string): string;
declare var cordova: any;


/**
 * Generated class for the TransactionsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-transactions',
  templateUrl: 'transactions.html',
  styleUrls: ['transactions.scss'],
})
export class TransactionsPage {
  public today: any = this;
  public diffInMs: any = this;

  public mvts: any = [];
  public num_dossier: string = '';
  public nom_benef: string = '';
  public validite: string = '';
  public statut: string = '';
  public REF_REGLEMENT: any = this;
  public etat_1: any = this;
  public REF_REGLEMENT_Transfert: any = this;
  public adresse_url: any = this;

  public swift: any = this;
  public statuuut: any = this;
  public trackerInfo: any = [];
  public listNodes: any = [];
  public refReglement: any = this;
  public CodeBanque: any = this;
  public JourTRK: any = this;
  val_token: any;
  token: any;
  options: any;
  operationCompleted: boolean = false;
  navParams: any;
  navigation: any;
  UserName: any;

  constructor(
    public http: HttpClient,
    public navCtrl: NavController,
    public loadingCtrl: LoadingController,
    public modalController: ModalController,
    public alerCtrl: AlertController,
    public storageService: StorageService,
    public router: Router,
    public file: File,
    public fileTransfer: FileTransfer,
    private fileOpener: FileOpener,
  ) {

    this.storageService.read('username').then((usern) => {
      if (usern.value) {
        this.UserName = usern.value;
      }
    });

    this.navigation = this.router.getCurrentNavigation();
    if (this.navigation.extras?.state) {
      this.navParams = this.navigation.extras.state;
    }

    this.adresse_url = environment.url_mobile;
    this.mvts = this.navParams.mvts;
    this.num_dossier = this.navParams.num_dossier;
    this.nom_benef = this.navParams.nom_benef;
    this.validite = this.navParams.validite;
    this.statut = this.navParams.statut;

    this.statuuut = localStorage.getItem("statuuut");
  }

  async goEtatTransfert_1(REF_REGLEMENT: any, CodeBanque: any, JourTRK: any) {
    this.today = new Date().toLocaleDateString();

    let date = new Date();

    this.etat_1 = '';

    this.REF_REGLEMENT_Transfert = REF_REGLEMENT;
    this.JourTRK = JourTRK;
    localStorage.setItem("refReglement", REF_REGLEMENT);
    localStorage.setItem("CodeBanque", CodeBanque);

    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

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

        this.http.post(this.adresse_url + 'api/SuiviPaiement', JSON.stringify(body), this.options)

          .subscribe((data: any) => {
            this.etat_1 = data;
            if (this.etat_1 !== null) {
              loader.dismiss();
              document.getElementById("modal-order_1")?.classList.add("uk-open");
              document.getElementById("modal-order_1")?.classList.add("uk-flex");
            }
          }, error => {
            if (error.status !== 401) {
              this.presentAlert("Erreur, veuillez contacter l'administrateur !");
            }
            loader.dismiss();
          });
      }
    });

    let body = {
      "num_dossier": this.num_dossier,
      "ref_reglement": this.REF_REGLEMENT_Transfert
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
  goDetails(mvt: any): void {
    this.REF_REGLEMENT = mvt.REF_REGLEMENT;

    (<HTMLInputElement>document.getElementById('date_paiement_1')).innerHTML = mvt.DATE_REGLEMENT;

    (<HTMLInputElement>document.getElementById('date_val_paiement_1')).innerHTML = mvt.DATE_VALEUR_CRP;


    if (this.UserName.toLocaleLowerCase() == "test_tfb") {
      (<HTMLInputElement>document.getElementById('compte_paiement_1')).innerHTML = "xxxxxxxxxxxxxxxx";

      (<HTMLInputElement>document.getElementById('ref_paiement_1')).innerHTML = "xxxxx";
    }

    else {
      (<HTMLInputElement>document.getElementById('compte_paiement_1')).innerHTML = mvt.COMPTE_BENEFICIAIRE;

      (<HTMLInputElement>document.getElementById('ref_paiement_1')).innerHTML = mvt.REF_REGLEMENT;
    }

    if (mvt.MOTIF_PAIEMENT == 'S') {
      (<HTMLInputElement>document.getElementById('montant_paiement_1')).innerHTML = mvt.MNT_REGLEMENT_TND + " TND";

      (<HTMLInputElement>document.getElementById('motif_paiement_1')).innerHTML = "Séjour";
    } else if (mvt.MOTIF_PAIEMENT == 'I') {
      (<HTMLInputElement>document.getElementById('montant_paiement_1')).innerHTML = mvt.MNT_REGLEMENT_TND + " TND";

      (<HTMLInputElement>document.getElementById('motif_paiement_1')).innerHTML = "Installation";
    } else if (mvt.MOTIF_PAIEMENT == 'E') {
      (<HTMLInputElement>document.getElementById('montant_paiement_1')).innerHTML = mvt.MNT_REGLEMENT + " " + mvt.SIGLE_DEVISE;

      (<HTMLInputElement>document.getElementById('motif_paiement_1')).innerHTML = "Etude";
    }
  }


  /**
 * Convert a base64 string in a Blob according to the data and contentType.
 *
 * @param b64Data {String} Pure base64 string without contentType
 * @param contentType {String} the content type of the file i.e (application/pdf - text/plain)
 * @param sliceSize {Int} SliceSize to process the byteCharacters
 * @see http://stackoverflow.com/questions/16245767/creating-a-blob-from-a-base64-string-in-javascript
 * @return Blob
 */
  b64toBlob(b64Data: any, contentType: any, sliceSize: any) {
    contentType = contentType || '';
    sliceSize = sliceSize || 512;

    var byteCharacters = atob(b64Data);
    var byteArrays = [];

    for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      var slice = byteCharacters.slice(offset, offset + sliceSize);

      var byteNumbers = new Array(slice.length);
      for (var i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }

      var byteArray = new Uint8Array(byteNumbers);

      byteArrays.push(byteArray);
    }

    var blob = new Blob(byteArrays, { type: contentType });
    return blob;
  }

  async get_swift() {
    this.http.get(this.adresse_url + 'banks/10/swifts/OPS' + this.REF_REGLEMENT + this.num_dossier, this.options)
      .subscribe((OPSResponse: any) => {
        this.swift = OPSResponse.pdfBase64;
        this.loadingCtrl.create({
          message: 'Veuillez patienter SVP ...'
        }).then(async (data: any) => {
          var myBase64 = this.swift;
          // The name of your file
          var filename = 'swift-' + this.REF_REGLEMENT + '.pdf';
          // Save the file to the device's filesystem
          const savedFile = await Filesystem.writeFile({
            path: filename, // Specify the desired file name and extension
            data: myBase64,
            directory: Directory.Documents,
            recursive: true,
          });
          // Read the file contents
          const fileData = await Filesystem.readFile({
            path: filename,
            directory: Directory.Documents,
          });

          // Open the file
          this.fileOpener.showOpenWithDialog(savedFile.uri, 'application/pdf') // Adjust the MIME type as per your file type
            .then(() => console.log('File opened successfully'))
            .catch(error => console.error('Error opening file', error));
        });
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

  backHome() {
    // this.router.navigate(['/dossiers']);
    this.router.navigateByUrl('/dossiers', { replaceUrl: true });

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

  goLogin() {
    this.router.navigate(['/login'], );
  }

  GoTracker() {
    document.getElementById("modal-order_1")?.classList.remove("uk-open");
    document.getElementById("modal-order_1")?.classList.remove("uk-flex");
    this.router.navigate(['/tracker']);
  }

  reset(idModal: string): void {
    document.getElementById(idModal)?.classList.remove("uk-open");
    document.getElementById(idModal)?.classList.remove("uk-flex");
  }

  openModal(idModal: string) {
    document.getElementById(idModal)?.classList.add("uk-open");
    document.getElementById(idModal)?.classList.add("uk-flex");
  }
}
