import { Component, OnInit } from '@angular/core';
import { AppComponent } from '../app.component';
import {Route, Router} from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(public home:AppComponent,public route:Router) { }
  ngOnInit() {
  }

  log_out()
  {
    localStorage.setItem('id', "");
    this.route.navigate(['/']);

  }

}
