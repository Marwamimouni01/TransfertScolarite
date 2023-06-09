import {Component, ViewChild} from '@angular/core';
import {LoginPage} from "../login/login.page";
import {IonMenu, IonRouterOutlet, MenuController, NavController, Platform} from "@ionic/angular";
import {Router} from "@angular/router";
import {StorageService} from "../../services/storage.service";
import { Location } from '@angular/common';

@Component({
  selector: 'app-menu',
  templateUrl: 'home.component.html',
  styleUrls: ['home.component.scss'],
})
export class HomeComponent {
  @ViewChild(NavController) nav?: NavController ;
  @ViewChild(IonRouterOutlet, { static: true }) menuContent?: IonRouterOutlet;
  @ViewChild(IonMenu, { static: true }) menu?: IonMenu;

  rootPage:any = LoginPage;

  Menu: any;
  pages: Array<{title: string, component: any}>;
  activePage: any;

  // constructor(public platform: Platform, public statusBar: StatusBar, public splashScreen: SplashScreen,public menuCtrl: MenuController) {
  constructor(public platform: Platform,
              public menuCtrl: MenuController,
              private router: Router,
              private storageService: StorageService,
              private location: Location) {
    this.initializeApp();

    // Okay, so the platform is ready and our plugins are available.
    // Here you can do any higher level native things you might need.
    //statusBar.hide();
    //splashScreen.hide();

    this.pages = [
      { title: 'Mes dossiers', component: 'dossiers' },
      { title: 'Mes comptes', component: 'comptes' },
      { title: 'Simulateur', component: 'simulateur' },
      { title: 'Gérer mes informations', component: 'informations' },
      { title: 'Réclamations', component: 'reclamation' },
      { title: 'Paramètres', component: 'parametres' },
      { title: 'A propos', component: 'about' },
      { title: 'Aide', component: 'aide' },
      { title: 'Déconnexion', component: 'deconnexion' }
    ];
    this.activePage = this.pages[0];
  }

  toggleMenu() {
    this.menu?.toggle();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.activePage = this.pages[0];
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      //this.statusBar.styleDefault();
      //this.splashScreen.hide();
      // hide white page
      //this.statusBar.overlaysWebView(true);

      //this.statusBar.styleDefault();
      //this.statusBar.backgroundColorByHexString("#fff");

    });
  }

  public checkActivePage(page: any): boolean {
    if (this.activePage === null) {
      this.activePage = this.pages[0];
    }
    return page === this.activePage;
  }

  openPage(page: any): void {
    this.router.navigate([page.component]);
    this.activePage = page;
    this.menuCtrl.close();
  }

  goHome(): void {
    this.router.navigate(['/dossiers']);
    this.menuCtrl.close();
  }

  ConfirmDeconnexion(): void {
    document.getElementById("modal_deconnexion")?.classList.add("uk-open");
    document.getElementById("modal_deconnexion")?.classList.add("uk-flex");
  }

  goDeconnexion(): void {
    document.getElementById("modal_deconnexion")?.classList.remove("uk-open");
    document.getElementById("modal_deconnexion")?.classList.remove("uk-flex");
    // this.reset();
    this.storageService.read('username').then((usern) => {
      localStorage.clear();
      this.storageService.clear();
      if (usern.value) {
        this.router.navigate(['/login'], {
          queryParams: {
            UserName: usern.value,
          },
        });
      } else {
        this.router.navigate(['/login']);
      }
      this.menuCtrl.close();
      this.platform.backButton.unsubscribe();
      this.location.replaceState('/login');
      this.activePage = this.pages[0];
    });
  }

  reset(): void {
    document.getElementById("modal_deconnexion")?.classList.remove("uk-open");
    document.getElementById("modal_deconnexion")?.classList.remove("uk-flex");
  }
}
