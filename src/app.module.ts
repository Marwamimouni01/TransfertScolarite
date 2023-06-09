import {NgModule, ErrorHandler, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {IonicModule, IonicRouteStrategy, NavParams} from '@ionic/angular';
import { TimelineComponent, TimelineItemComponent,TimelineTimeComponent } from './components/timeline/timeline';
import {RouteReuseStrategy, RouterModule} from "@angular/router";
import {HOME_ROUTE} from "./app-routing.module";
import {CommonModule} from "@angular/common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MainComponent} from "./main/main.component";
import {LoginPage} from "./pages/login/login.page";
import {LOGIN_ROUTE} from "./pages/login/login-routing.module";
import {ExtendMenuProvider} from "./providers/extend-menu/extend-menu";
import {HomeComponent} from "./pages/home/home.component";
import {DossiersPage} from "./pages/dossiers/dossiers.page";
import {SwiperModule} from "swiper/angular";
import {AidePage} from "./pages/aide/aide";
import {AboutPage} from "./pages/about/about";
import {SimulateurPage} from "./pages/simulateur/simulateur";
import {GereInformationsPage} from "./pages/gere-informations/gere-informations";
import {ReclamationPage} from "./pages/reclamation/reclamation";
import {ParametresPage} from "./pages/parametres/parametres";
import {InformationsPage} from "./pages/informations/informations";
import {PasswordPage} from "./pages/password/password";
import {TransfertPage} from "./pages/transfert/transfert";
import { TrackerPage } from './pages/tracker/tracker';
import {TransactionsPage} from "./pages/transactions/transactions";
import {ComptesPage} from "./pages/comptes/comptes.page";
import {ExtraitPage} from "./pages/extrait/extrait.page";
import {UnauthorizedInterceptor} from "./services/interceptor";
import {IonicStorageModule} from "@ionic/storage-angular";
import {FileOpener} from '@ionic-native/file-opener/ngx';
import {FileTransfer} from '@ionic-native/file-transfer/ngx';
import { File } from '@ionic-native/file/ngx';

@NgModule({
  declarations: [
    MainComponent,
    HomeComponent,
    DossiersPage,
    LoginPage,
    AidePage,
    AboutPage,
    SimulateurPage,
    GereInformationsPage,
    ReclamationPage,
    ParametresPage,
    InformationsPage,
    PasswordPage,
    TransfertPage,
    TrackerPage,
    TransactionsPage,
    ComptesPage,
    ExtraitPage,
    TimelineComponent,
    TimelineItemComponent,
    TimelineItemComponent  ,
    TimelineTimeComponent
  ],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    IonicModule.forRoot(),
    BrowserModule,
    HttpClientModule,
    IonicStorageModule.forRoot(),
    RouterModule.forRoot(HOME_ROUTE, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', scrollOffset: [0, 64] }),
    RouterModule.forChild(LOGIN_ROUTE),
    CommonModule,
    SwiperModule

  ],
  bootstrap: [MainComponent],
  entryComponents: [
    LoginPage,
    TimelineComponent,
    TimelineItemComponent,
    TimelineTimeComponent
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: UnauthorizedInterceptor, multi: true },
    ExtendMenuProvider,
    NavParams,
    File,
    FileTransfer,
    FileOpener
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {}

