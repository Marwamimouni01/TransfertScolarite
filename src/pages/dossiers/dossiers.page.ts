import {ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, ViewChild} from '@angular/core';
import {
  AlertController,
  LoadingController,
  MenuController,
  ModalController,
  NavController,
  NavParams,
  Platform
} from '@ionic/angular';
import {FileOpener} from '@ionic-native/file-opener/ngx';
import {
  FileTransfer,
  FileTransferObject,
} from '@ionic-native/file-transfer/ngx';
import { File } from '@ionic-native/file/ngx';

import {HttpClient, HttpHeaders} from '@angular/common/http';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {environment} from "../../environments/environment";
import {Router} from "@angular/router";
import {StorageService} from "../../services/storage.service";
import {SwiperComponent} from "swiper/angular";
import SwiperCore, {Pagination} from "swiper";
import {Directory, Filesystem} from "@capacitor/filesystem";

declare function unescape(s: string): string;
declare function escape(s: string): string;

export interface MouvementsDossierScolariteResponseTypeArray {
  array: MouvementsDossierScolariteResponseType[];
}

export interface MouvementsDossierScolariteResponseType {
  BANQUE_ETRANGERE: string;
  CODE_DEVISE: string;
  COMPTE_BENEFICIAIRE: string;
  COMPTE_ETUDIANT: string;
  COMPTE_UNIVERSITE: string;
  CodeBanque: string;
  DATE_JOURNEE: string;
  DATE_JOURNEE_TELECOMP: string;
  DATE_REGLEMENT: string;
  DATE_VALEUR_CRP: string;
  JourTRK: string;
  MNT_ORDRE_DVS: string;
  MNT_REGLEMENT: string;
  MNT_REGLEMENT_TND: string;
  MOTIF_PAIEMENT: string;
  NATURE_PAIEMENT: string;
  NOM_BENEFICIAIRE: string;
  NOM_ETUDIANT: string;
  NOM_UNIVERSITE: string;
  REF_REGLEMENT: string;
  SIGLE_DEVISE: string;
  SUITE_NOM_UNIVERSITE: string;
  TYPE_PAIEMENT: string;
}

export interface DroitTransfertResponseType {
  BANQUE_ETRANGERE: string;
  MNT_INSTALLATION_AUTORISE: string;
  MNT_INSTALLATION_RESTANT_Actuel: string;
  MNT_INSTALLATION_RESTANT_Total: string;
  MNT_INSTALLATION_UTILISE: string;
  MNT_SEJOUR_AUTORISE: string;
  MNT_SEJOUR_RESTANT_Actuel: string;
  MNT_SEJOUR_RESTANT_Total: string;
  MNT_SEJOUR_UTILISE: string;
  MNT_SJR_rstntTot: string;
}


@Component({
  selector: 'app-dossiers',
  templateUrl: 'dossiers.page.html',
  styleUrls: ['dossiers.page.scss'],
})
export class DossiersPage {

  public details: any;
  public numDossier: any;
  public selectedFolder: string = '';
  public UserName: any = '';
  public numCompte: any;
  public mobile: any;
  public mobile_minimized: any;
  public date_dossier: any;
  public dossiers: any = [];
  public mouvements: any = [];
  public droits: any;
  public dynamic_html: string = '';
  public nom_benef: string = '';
  public solde_compte: string = '';
  public validite: string = '';
  public statut: string = '';
  public REF_REGLEMENT: any;
  public REF_REGLEMENT_Transfert: any;
  public swift: any;
  public etat: any;
  public booleanStatut: any;
  public SWIFT_GENERE: any;
  public statuuut: any;
  public JourTRK: any;
  public popupschool: any;
  public adresse_url = environment.url_mobile;
  public adresse_url_AD = environment.url_WSAD_mobile;
  height: any;
  public NOM_BENEFICIAIRE = '';
  public nom: any;
  public mobiletn: any;
  public mobile1: any;
  public profession: any;
  public email: any;
  public referentiel: any;
  public Compte_principale: any;
  public affichageSchool: any = false;
  options: any;

  image: SafeResourceUrl = {};
  image1 = '';
  titre = '';
  titre2 = '';
  val_token = '';
  private token: any = 1;

  @ViewChild('slides', { static: false }) slides?: ElementRef;
  @ViewChild('nomBeneficiaire', { static: false }) nomBeneficiaire?: ElementRef;
  @ViewChild('compteBeneficiaire', { static: false }) compteBeneficiaire?: ElementRef;
  @ViewChild('typePaiement', { static: false }) typePaiement?: ElementRef;
  @ViewChild('natureEtude', { static: false }) natureEtude?: ElementRef;
  @ViewChild('compteDonneurOrdre', { static: false }) compteDonneurOrdre?: ElementRef;
  @ViewChild('validiteElement', { static: false }) validiteElement?: ElementRef;
  @ViewChild('statutElement', { static: false }) statutElement?: ElementRef;
  @ViewChild('selectedFolderElement', { static: false }) selectedFolderElement?: ElementRef;
  @Output() toggle = new EventEmitter<void>();
  @ViewChild('swiper') swiper?: SwiperComponent;

  constructor(public navCtrl: NavController,
              public navParams: NavParams,
              public platform: Platform,
              public alertCtrl: AlertController,
              public storageService: StorageService,
              public loadingCtrl: LoadingController,
              public platfrom: Platform,
              public http: HttpClient,
              private sanitizer: DomSanitizer,
              private router: Router,
              private modalController: ModalController,
              public menuCtrl: MenuController,
              private ref:ChangeDetectorRef,
              private fileOpener: FileOpener,
              public file: File,
              public fileTransfer: FileTransfer
  ) {
    SwiperCore.use([Pagination]);

    this.height = this.platform.height();

    this.popupschool = localStorage.getItem("popupschool");

    if (navParams.get("rib") != undefined)
      this.numCompte = navParams.get("rib").substring(5, 18);

    setTimeout(() => {
      this.slideChanged();
    }, 200);


    this.storageService.read('token').then((token: any) => {
      if (token.value) {
        this.val_token = this.utf8_to_b64(token.value);
        this.token = token.value;
        const headers = new HttpHeaders({
          Accept: 'application/json',
          'Access-Control-Allow-Headers': 'Content-Type,Authorization',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + this.token,
        });
        this.options = { headers: headers };
      }
    });
  }

  ngAfterContentChecked(): void {
    if (this.swiper) {
      this.swiper.updateSwiper({});
    }
  }

  openMenu() {
    this.menuCtrl.toggle('mainMenu');
  }

  //Lors du décryptage
  utf8_to_b64(str: string) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  b64_to_utf8(str: any): any {
    return decodeURIComponent(escape(window.btoa(str)));
  }

  closeschool(): void {
    localStorage.setItem("popupschool", "false");
  }

  openModalPack(): void {
    const modal_school = document.getElementById('modal-school');
    if (modal_school) {
      modal_school.classList.remove('uk-open');
      modal_school.classList.remove('uk-flex');
    }

    const modal_pckStudent = document.getElementById('modal-pckStudent');
    if (modal_pckStudent) {
      modal_pckStudent.classList.remove('uk-open');
      modal_pckStudent.classList.remove('uk-flex');
    }
  }

  openModal(idModal: string) {
    document.getElementById(idModal)?.classList.add("uk-open");
    document.getElementById(idModal)?.classList.add("uk-flex");
  }

  reset(idModal: string): void {
    document.getElementById(idModal)?.classList.remove("uk-open");
    document.getElementById(idModal)?.classList.remove("uk-flex");
  }

  getActiveIndex(): any {
    return this.swiper?.swiperRef.activeIndex ?? -1;
  }

  async slideChanged() {
    let loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …"
    });
    await loader.present();
      this.storageService.read('username').then((usern) => {
        if (usern.value) {
          this.UserName = usern.value;
            let currentIndex = this.getActiveIndex();
            setTimeout(() => {
              let body = {
               // login: this.UserName
                login: "2523S"
                // login:"lahiouel"
                
              }
              this.http.post(this.adresse_url_AD + "WSActiveDirectory/api/LoginEncrypted", JSON.stringify(body), this.options)

                .subscribe((loginEncryptedResponse: any) => {

                  this.storageService.create("UserNameDigiTransfert", loginEncryptedResponse.Login);
                  this.storageService.create("referentiel", loginEncryptedResponse.referentiel);
                  localStorage.setItem("UserNameDigiTransfert", loginEncryptedResponse.Login);
                  this.numCompte = loginEncryptedResponse.Compte_principale;
                  this.mobile = loginEncryptedResponse.mobile;
                  this.mobile_minimized = loginEncryptedResponse.mobile.substring(2, 6);

                  this.nom = loginEncryptedResponse.nom;
                  localStorage.setItem("nom", this.nom);
                  this.mobiletn = loginEncryptedResponse.mobile;
                  localStorage.setItem("mobiletn", this.mobiletn);
                  this.mobile1 = loginEncryptedResponse.mobile1;
                  localStorage.setItem("mobile1", this.mobile1);
                  this.profession = loginEncryptedResponse.profession;
                  localStorage.setItem("profession", this.profession);
                  this.email = loginEncryptedResponse.email;
                  localStorage.setItem("email", this.email);
                  localStorage.setItem("canal", loginEncryptedResponse.canalOtp);


                  this.referentiel = loginEncryptedResponse.referentiel;
                  localStorage.setItem("referentiel", this.referentiel);
                  localStorage.setItem("Compte_principale", loginEncryptedResponse.Compte_principale);

                  localStorage.setItem("numcompte", this.numCompte);
                  localStorage.setItem("numTel", this.mobile);

                  localStorage.setItem('numtelminimized', this.mobile_minimized);
                  localStorage.setItem('numtelminimized', this.mobile_minimized);
                  localStorage.setItem('numtelminimized', this.mobile_minimized);

                  let body1 = {
                    "cryptedCpt": this.numCompte,
                  }
                  
                  this.http.post(this.adresse_url + "comptes/dossierScolarite_cryptedData", JSON.stringify(body1), this.options)

                    .subscribe((dossierScolarite_cryptedDataResponse: any) => {
                      this.dossiers = dossierScolarite_cryptedDataResponse;
                      if (this.dossiers.dossiers_scolarite.length != 0) {
                        let currentIndex1 = this.getActiveIndex();

                        let taille = dossierScolarite_cryptedDataResponse.dossiers_scolarite.length;

                        let x = currentIndex1;

                        if (currentIndex1 <= (taille - 1)) {
                          x = currentIndex1;
                        }
                        else {
                          x = taille - 1;
                        }


                        currentIndex = x;

                        if (taille == 1) {
                          currentIndex = 0;
                        }
                        this.NOM_BENEFICIAIRE = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NOM_BENEFICIAIRE;
                        localStorage.setItem("NOM_BENEFICIAIRE", this.NOM_BENEFICIAIRE);


                        if (this.UserName.toLowerCase() == "test_tfb") {
                          (<HTMLInputElement>document.getElementById('nom-beneficiaire')).innerHTML = "xxxxxxxxxx";

                          (<HTMLInputElement>document.getElementById('compte-beneficiaire')).innerHTML = "xxxxxxxxxxxxxxxxxx";

                          (<HTMLInputElement>document.getElementById('type-paiement')).innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].TYPE_PAIEMENT;

                          (<HTMLInputElement>document.getElementById('nature-etude')).innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NATURE_ETUDE;

                          (<HTMLInputElement>document.getElementById('compte-donneur-ordre')).innerHTML = "xxxxxxxxxxxxx";

                          (<HTMLInputElement>document.getElementById('validite')).innerHTML = (this.dossiers.dossiers_scolarite[currentIndex].DATE_DEBUT_VALIDITE).substring(3, 10) + " - " + (this.dossiers.dossiers_scolarite[currentIndex].DATE_FIN_VALIDITE).substring(3, 10);
                          this.statuuut = this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER;
                          localStorage.setItem("statuuut", this.statuuut);

                          if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'S') {
                            (<HTMLInputElement>document.getElementById('statut')).innerHTML = "En cours";

                          } else if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'C') {
                            (<HTMLInputElement>document.getElementById('statut')).innerHTML = "Clôturé";
                          } else if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'R') {
                            (<HTMLInputElement>document.getElementById('statut')).innerHTML = "Rejeté";
                          }
                          this.booleanStatut = this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER;

                          this.selectedFolder = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NUM_DOSSIER;
                          this.nom_benef = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NOM_BENEFICIAIRE;

                          this.validite = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_DEBUT_VALIDITE + " - " + dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_FIN_VALIDITE;
                          this.statut = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].ETAT_DOSSIER;

                          this.date_dossier = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_DOSSIER;

                        }
                        else {
                          if (this.nomBeneficiaire) {
                            this.nomBeneficiaire.nativeElement.innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NOM_BENEFICIAIRE;
                          }

                          if (this.compteBeneficiaire) {
                            this.compteBeneficiaire.nativeElement.innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].COMPTE_BENEFICIAIRE;
                          }
                          if (this.typePaiement) {
                            this.typePaiement.nativeElement.innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].TYPE_PAIEMENT;
                          }
                          if (this.natureEtude) {
                            this.natureEtude.nativeElement.innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NATURE_ETUDE;
                          }
                          if (this.compteDonneurOrdre) {
                            this.compteDonneurOrdre.nativeElement.innerHTML = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].RACINE_COMPTE;
                          }
                          if (this.validiteElement) {
                            this.validiteElement.nativeElement.innerHTML = (this.dossiers.dossiers_scolarite[currentIndex].DATE_DEBUT_VALIDITE).substring(3, 10) + " - " + (this.dossiers.dossiers_scolarite[currentIndex].DATE_FIN_VALIDITE).substring(3, 10);
                          }
                          this.statuuut = this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER;
                          localStorage.setItem("statuuut", this.statuuut);

                          if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'S') {
                            if (this.statutElement) {
                              this.statutElement.nativeElement.innerHTML = "En cours";
                            }
                          } else if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'C') {
                            if (this.statutElement) {
                              this.statutElement.nativeElement.innerHTML = "Clôturé";
                            }
                          } else if (this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER == 'R') {
                            if (this.statutElement) {
                              this.statutElement.nativeElement.innerHTML = "Rejeté";
                            }
                          }
                          this.booleanStatut = this.dossiers.dossiers_scolarite[currentIndex].ETAT_DOSSIER;

                          this.selectedFolder = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NUM_DOSSIER;
                          this.nom_benef = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].NOM_BENEFICIAIRE;

                          this.validite = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_DEBUT_VALIDITE + " - " + dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_FIN_VALIDITE;
                          this.statut = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].ETAT_DOSSIER;
                          this.date_dossier = dossierScolarite_cryptedDataResponse.dossiers_scolarite[currentIndex].DATE_DOSSIER;
                        }

                        // UNUSED BLOC
                        if (this.selectedFolderElement) {
                          const selectedFolderText = this.selectedFolderElement.nativeElement.textContent;
                          localStorage.setItem('selectedFolder', selectedFolderText);
                        }

                        this.http.get<DroitTransfertResponseType>(this.adresse_url + 'api/DroitTransfert/' + this.selectedFolder, this.options)


                          .subscribe((droitTransfertResponse: any) => {
                            this.droits = droitTransfertResponse;
                            localStorage.setItem("mntSejourReste", droitTransfertResponse.MNT_SJR_rstntTot);
                            // localStorage.setItem("mntSejourReste",droitTransfertResponse.MNT_SEJOUR_RESTANT_Actuel);
                            localStorage.setItem("mntInstallationReste", droitTransfertResponse.MNT_INSTALLATION_RESTANT_Total);
                            this.ref.detectChanges();
                          }, error => {
                            if (error.status !== 401) {
                              this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                            }
                          });

                        this.http.get<any>(this.adresse_url + 'api/MouvementsDossierScolarite/' + this.selectedFolder, this.options)


                          .subscribe((mouvementsDossierScolariteResponse: any) => {
                            this.mouvements = mouvementsDossierScolariteResponse;
                            this.ref.detectChanges();
                            var popup_data = "";
                            var dynamic_html = "";
                            loader.dismiss();
                          }, error => {
                            if (error.status !== 401) {
                              this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                            }
                            loader.dismiss();
                          });
                      }
                      else {
                        loader.dismiss();
                      }
                    }, error => {
                      if (error.status !== 401) {
                        this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                      }
                      loader.dismiss();
                    });
                }, error => {
                  if (error.status !== 401) {
                    this.presentAlert("Erreur, veuillez contacter l'administrateur !");
                  }
                  loader.dismiss();
                });

            }, 100);
     } else {
          loader.dismiss();
        }
    }, error => {
        loader.dismiss();
      });
  }

  async goEtatTransfert(REF_REGLEMENT: any, CodeBanque: any, JourTRK: any) {

    this.etat = '';
    localStorage.setItem("refReglement", REF_REGLEMENT);
    localStorage.setItem("CodeBanque", CodeBanque);
    localStorage.setItem("JourTRK", JourTRK);

    this.REF_REGLEMENT_Transfert = REF_REGLEMENT;
    this.JourTRK = JourTRK;
    // this.JourTRK = 20;

    let body = {
      "num_dossier": this.selectedFolder,
      "ref_reglement": this.REF_REGLEMENT_Transfert
    }

    const loader = await this.loadingCtrl.create({
      message: "Veuillez patienter SVP …",
    });
    await loader.present();

    this.http.post(this.adresse_url + 'api/SuiviPaiement', JSON.stringify(body), this.options)

      .subscribe((suiviPaiementResponse: any) => {
        this.etat = suiviPaiementResponse;
        if (suiviPaiementResponse) {
          loader.dismiss();
          document.getElementById('modal-order')?.classList.add("uk-open");
          document.getElementById('modal-order')?.classList.add("uk-flex");
        }
      });
  }

  goDetailsFast(REF_REGLEMENT: any,
                MNT_REGLEMENT: any,
                MOTIF_PAIEMENT: any,
                DATE_REGLEMENT: any,
                DATE_VALEUR_CRP: any,
                COMPTE_BENEFICIAIRE: any,
                SIGLE_DEVISE: any,
                MNT_REGLEMENT_TND: any): void {

    this.REF_REGLEMENT = REF_REGLEMENT;
    (<HTMLInputElement>document.getElementById('date_paiement_fast')).innerHTML = DATE_REGLEMENT;
    (<HTMLInputElement>document.getElementById('date_val_paiement_fast')).innerHTML = DATE_VALEUR_CRP;


    if (this.UserName.toLocaleLowerCase() == "test_tfb") {
      (<HTMLInputElement>document.getElementById('compte_paiement_fast')).innerHTML = "xxxxxxxxxxxxxxxx";
      (<HTMLInputElement>document.getElementById('ref_paiement_fast')).innerHTML = "xxxxx";
    }

    else {
      (<HTMLInputElement>document.getElementById('compte_paiement_fast')).innerHTML = COMPTE_BENEFICIAIRE;
      (<HTMLInputElement>document.getElementById('ref_paiement_fast')).innerHTML = REF_REGLEMENT;
    }

    if (MOTIF_PAIEMENT == 'S') {
      (<HTMLInputElement>document.getElementById('montant_paiement_fast')).innerHTML = MNT_REGLEMENT_TND + " TND";

      (<HTMLInputElement>document.getElementById('motif_paiement_fast')).innerHTML = "Séjour";
    } else if (MOTIF_PAIEMENT == 'I') {
      (<HTMLInputElement>document.getElementById('montant_paiement_fast')).innerHTML = MNT_REGLEMENT_TND + " TND";

      (<HTMLInputElement>document.getElementById('motif_paiement_fast')).innerHTML = "Installation";
    } else if (MOTIF_PAIEMENT == 'E') {
      (<HTMLInputElement>document.getElementById('montant_paiement_fast')).innerHTML = MNT_REGLEMENT + " " + SIGLE_DEVISE;

      (<HTMLInputElement>document.getElementById('motif_paiement_fast')).innerHTML = "Etude";
    }
  }

  goLogin(): void {
    this.router.navigate(['/login']);
    localStorage.setItem("numcompte", "");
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
  GoTracker(): void {
    const modal_infos = document.getElementById('modal-infos');
    if (modal_infos) {
      modal_infos.classList.remove('uk-open');
      modal_infos.classList.remove('uk-flex');
    }
    this.router.navigate(['/tracker']);
  }

  goTrans() {
    const data = {
      mvts: this.mouvements,
      num_dossier: this.selectedFolder,
      nom_benef: this.nom_benef,
      validite: this.validite,
      statut: this.statut
    };
    this.router.navigate(['/transactions'], { state: data });
  }

  goTransfert() {
    const data = {
      num_dossier: this.selectedFolder,
      nom_benef: this.nom_benef,
      validite: this.validite,
      statut: this.statut,
      date_dossier: this.date_dossier
    };
    this.router.navigate(['/transfert'], { state: data });
  }

  goPara() {
    this.router.navigate(['/para']);
  }

  goSimulateur() {
    this.router.navigate(['/simulateur']);
  }

  goAbout(): void {
    this.router.navigate(['/about']);
  }

  dismissModal() {
    this.modalController.dismiss();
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
  b64toBlob(b64Data: any, contentType: any, sliceSize: any): any {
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
    this.http.get(this.adresse_url + 'banks/10/swifts/OPS' + this.REF_REGLEMENT + this.selectedFolder, this.options)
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
          console.log ('savedFile',savedFile.uri )
          // Read the file contents
          const fileData = await Filesystem.readFile({
            path: filename,
            directory: Directory.Documents,
          });

          // Do something with the file data
          console.log('fileData : ',fileData.data);

          // Open the file
          this.fileOpener.showOpenWithDialog(savedFile.uri, 'application/pdf') // Adjust the MIME type as per your file type
            .then(() => console.log('File opened successfully'))
            .catch(error => console.error('Error opening file', error));
        });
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
}

