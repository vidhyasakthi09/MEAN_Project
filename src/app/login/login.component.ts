import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  obj: any = {};
  
  // login successful
  dolog(obj?: any): void {
    //when login successful set the login to 1
    sessionStorage.setItem('user_id','1');
    sessionStorage.setItem('username','Mike');
  }
  constructor() { }

  ngOnInit() {
  }

}
