import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

declare var componentHandler: any;

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit, AfterViewInit {
  search: string = "";
  resp: string = "";
  private SearchUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s='+this.search;
  rest: any = {};
  res3: any = {};
  private RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
  show: boolean = false;
  is_login: string;
  username: string;
  constructor(private http: HttpClient) {
    this.is_login = sessionStorage.getItem('user_id') ? '1' : '0';
    this.username = sessionStorage.getItem('username') || 'Jack';
  }

  ngAfterViewInit() {
    // Upgrade MDL components after view initialization
    if (typeof componentHandler !== 'undefined') {
      componentHandler.upgradeDom();
    }
  }

  viewMeal(resp: string) {
    this.resp = resp;
    console.log(resp);
    this.RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
    document.getElementById('catg1')!.style.display="none";
    document.getElementById('catgN1')!.style.display="block";
    this.getRes3();
    this.getReceipe3();

  }


  viewSearch(search: string) {
    this.search = search;
    console.log(search);
    this.SearchUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s='+this.search;
    console.log(this.SearchUrl);
    document.getElementById('catg1')!.style.display="block";
    document.getElementById('catgN1')!.style.display="none";
    this.getJson();
    this.getResult();
    
  }

  getJson() {
    return this.http.get(this.SearchUrl)
  }

  getResult() {
    this.getJson().subscribe(rest => {
      console.log(rest);
      this.rest = rest;
      // Upgrade MDL after data is loaded
      setTimeout(() => {
        if (typeof componentHandler !== 'undefined') {
          componentHandler.upgradeDom();
        }
      }, 100);
    })
  }
  
  getRes3() {
    return this.http.get(this.RespUrl)
  }

  getReceipe3() {
    this.getRes3().subscribe(res3 => {
      console.log(res3);
      this.res3 = res3;
      // Upgrade MDL after data is loaded
      setTimeout(() => {
        if (typeof componentHandler !== 'undefined') {
          componentHandler.upgradeDom();
        }
      }, 100);
    })
  }

  ngOnInit() {
  }
}
