import {Component, ViewChild} from '@angular/core';
import {IonRouterOutlet} from "@ionic/angular";
import {HomeComponent} from "../pages/home/home.component";

@Component({
  selector: 'app-root',
  templateUrl: 'main.component.html'
})
export class MainComponent {
  // @ViewChild(IonRouterOutlet) menu?: IonRouterOutlet;

  constructor() {}
}
