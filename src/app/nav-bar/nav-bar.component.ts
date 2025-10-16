import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { MdlService } from '../services/mdl.service';

declare var componentHandler: any;

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit, AfterViewInit {

 title1 = 'Explore Food !';
  // Built by LucyBot. www.lucybot.co
  private randomUrl = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
  show: boolean = false;
  cat: string = "";
  resp: string = "";
  search: string = "";
  private SearchUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s='+this.search;
  rest: any = {};
  private CatUrl = 'https://www.themealdb.com/api/json/v1/1/filter.php?c='+this.cat;
  private RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
  //use is_login to monitor the loginstatue
  is_login: string;
  res: any = {};
  res2: any = {};
  res3: any = {};
  
  username: string;

  logout(): void {
    //refresh the session
    sessionStorage.clear();
    window.location.href = 'http://localhost:3000/logout';

  }

  constructor(private http: HttpClient, private mdlService: MdlService) {
    this.getRes();
    this.getReceipe();
    //change the is_login between 1 and 0
    this.is_login = sessionStorage.getItem('user_id') ? '1' : '0';
    this.username = sessionStorage.getItem('username') || 'Jack';
    
  }

  ngAfterViewInit() {
    // Upgrade MDL components after view initialization
    if (typeof componentHandler !== 'undefined') {
      componentHandler.upgradeDom();
    }
  }

  getRes() {
    return this.http.get(this.randomUrl)
  }

  getReceipe() {
    this.getRes().subscribe({
      next: (res) => {
        console.log(res);
        this.res = res;
        // Upgrade MDL after data is loaded
        setTimeout(() => {
          if (typeof componentHandler !== 'undefined') {
            componentHandler.upgradeDom();
          }
        }, 100);
      },
      error: (error) => {
        console.error('Error loading recipes:', error);
        this.res = { meals: [] }; // Set empty meals array on error
      }
    });
  }

  getRes2() {
    return this.http.get(this.CatUrl)
  }

  getReceipe2() {
    this.getRes2().subscribe({
      next: (res2) => {
        console.log(res2);
        this.res2 = res2;
        // Upgrade MDL after data is loaded
        setTimeout(() => {
          if (typeof componentHandler !== 'undefined') {
            componentHandler.upgradeDom();
          }
        }, 100);
      },
      error: (error) => {
        console.error('Error loading category recipes:', error);
        this.res2 = { meals: [] };
      }
    });
  }

  getRes3() {
    return this.http.get(this.RespUrl)
  }

  getReceipe3() {
    this.getRes3().subscribe({
      next: (res3) => {
        console.log(res3);
        this.res3 = res3;
        // Upgrade MDL after data is loaded
        setTimeout(() => {
          if (typeof componentHandler !== 'undefined') {
            componentHandler.upgradeDom();
          }
        }, 100);
      },
      error: (error) => {
        console.error('Error loading meal details:', error);
        this.res3 = { meals: [] };
      }
    });
  }

  onClickMe() {
   //this.show = !this.show;
  }

  ngOnInit() {
    
  }

  viewCat(cat: string) {
    this.cat = cat;
    console.log(cat);
    this.CatUrl = 'https://www.themealdb.com/api/json/v1/1/filter.php?c='+this.cat;
    this.show = true;
    document.getElementById('catg')!.style.display="block";
    document.getElementById('catgN')!.style.display="none";
    this.getRes2();
    this.getReceipe2();
  }

  viewMeal(resp: string) {
    this.resp = resp;
    console.log(resp);
    this.RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
    this.show = !this.show;
    document.getElementById('catg')!.style.display="none";
    document.getElementById('catgN')!.style.display="block";
    this.getRes3();
    this.getReceipe3();
  }

  viewSearch(search: string) {
    this.search = search;
    console.log(search);
    this.SearchUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s='+this.search;
    console.log(this.SearchUrl);
    this.getJson();
    this.getResult();
    
  }

  getJson() {
    return this.http.get(this.SearchUrl)
  }

  getResult() {
    this.getJson().subscribe({
      next: (rest) => {
        console.log(rest);
        this.rest = rest;
        // Upgrade MDL after data is loaded
        setTimeout(() => {
          if (typeof componentHandler !== 'undefined') {
            componentHandler.upgradeDom();
          }
        }, 100);
      },
      error: (error) => {
        console.error('Error searching recipes:', error);
        this.rest = { meals: [] };
      }
    });
  }
  
}