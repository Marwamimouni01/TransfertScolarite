import { Component, Input  } from '@angular/core';

/**
 * Generated class for the TimelineComponent component.
 *
 * See https://angular.io/api/core/Component for more info on Angular
 * Components.
 */
@Component({
  selector: 'timeline',
  templateUrl: 'timeline.html'
})
export class TimelineComponent {

  text: string;
  nbrNoeud;
  BENEFICIAIRE;
  nodesc;
  isRejected=false;
  @Input('endIcon') endIcon = "ionic";
  @Input('operationCompleted') operationCompleted = "false";

  constructor() {
    this.text = 'Hello World';
    this.nbrNoeud=localStorage.getItem("nbrNoeud");
    this.BENEFICIAIRE=localStorage.getItem("NOM_BENEFICIAIRE");
    if (localStorage.getItem("nodesc") != null) {
      this.nodesc=JSON.parse(localStorage.getItem("nodesc")!);

      for(var i=0;i< this.nodesc.length;i++)
      {
        if((this.nodesc[i].status == "Rejeté")||(this.nodesc[i].status == "Annulé"))
        {
          this.isRejected=true;
        }

      }
    }

  }

}

@Component({
  selector: 'timeline-item',
  template: '<ng-content></ng-content>'
})
export class TimelineItemComponent{
  nbrNoeud: any;
  BENEFICIAIRE: string = '';
  nodesc;
  timeline_height;

  constructor(){
    if (localStorage.getItem("nbrNoeud") != null) {
      this.nbrNoeud=localStorage.getItem("nbrNoeud");
      if (localStorage.getItem("NOM_BENEFICIAIRE") != null) {
        this.BENEFICIAIRE=localStorage.getItem("NOM_BENEFICIAIRE")!;
        if (localStorage.getItem("nodesc") != null) {
          this.nodesc=JSON.parse(localStorage.getItem("nodesc")!);

          this.timeline_height = this.nbrNoeud * 120 + 40; // + 80 for last comment

          document.documentElement.style.setProperty('--height', this.timeline_height + 'px');
        }
      }
    }
  }
}
@Component({
  selector:'timeline-time',
  template: '<span *ngIf="time && !time.substr(0,10).includes(\'0001\')">{{time.substr(0,10)}}</span>'+
  '<span *ngIf="time && !time.substr(0,10).includes(\'0001\') && otherBank === true">{{time.substr(11,5)}}</span>'+
  '<span *ngIf="time && !time.substr(0,10).includes(\'0001\') && otherBank === false"></span>'
})
export class TimelineTimeComponent{

  @Input('time') time: string = '';
  @Input('statusCode') statusCode = 0;
  @Input('otherBank') otherBank = true;
  nbrNoeud: any;
  BENEFICIAIRE: string = '';
  test="ugigi";
  nodesc=[];
  timeline_height;
  constructor(){
    if (localStorage.getItem("nbrNoeud") != null) {
      this.nbrNoeud=localStorage.getItem("nbrNoeud");
      if (localStorage.getItem("NOM_BENEFICIAIRE")!= null) {
        this.BENEFICIAIRE=localStorage.getItem("NOM_BENEFICIAIRE")!;
        if (localStorage.getItem("nodesc") != null) {
          this.nodesc=JSON.parse(localStorage.getItem("nodesc")!);
          this.timeline_height = this.nbrNoeud * 120+ 40 ; // + 80 for last comment
          document.documentElement.style.setProperty('--height', this.timeline_height + 'px');
        }
      }
    }
  }

}
