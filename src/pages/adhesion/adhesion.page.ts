import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-adhesion',
  templateUrl: './adhesion.page.html',
  styleUrls: ['./adhesion.page.scss'],
})
export class AdhesionPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  backInfo() {
    this.router.navigate(['/login']);
  }
}
