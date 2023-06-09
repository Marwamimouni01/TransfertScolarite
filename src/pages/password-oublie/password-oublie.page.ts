import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-password-oublie',
  templateUrl: './password-oublie.page.html',
  styleUrls: ['./password-oublie.page.scss'],
})
export class PasswordOubliePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  backInfo() {
    this.router.navigate(['/login']);
  }
}
