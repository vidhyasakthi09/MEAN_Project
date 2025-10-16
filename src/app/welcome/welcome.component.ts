import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

declare var componentHandler: any;

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss']
})
export class WelcomeComponent implements OnInit, AfterViewInit {

  title1 = 'Explore Food !';
  // Built by LucyBot. www.lucybot.co
  private randomUrl = 'https://www.themealdb.com/api/json/v1/1/list.php?c=list';
  show: boolean = false;
  cat: string = "";
  resp: string = "";
  private CatUrl = 'https://www.themealdb.com/api/json/v1/1/filter.php?c='+this.cat;
  private RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
  
  res: any = {};
  res2: any = {};
  res3: any = {};

  constructor(private http: HttpClient) {
    this.getRes();
    this.getReceipe();
    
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
    this.getRes().subscribe(res => {
      console.log(res);
      this.res = res;
      // Upgrade MDL after data is loaded
      setTimeout(() => {
        if (typeof componentHandler !== 'undefined') {
          componentHandler.upgradeDom();
        }
      }, 100);
    })
  }

  getRes2() {
    return this.http.get(this.CatUrl)
  }

  getReceipe2() {
    this.getRes2().subscribe(res2 => {
      console.log(res2);
      this.res2 = res2;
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

  onClickMe() {
    this.show = !this.show;
  }

  ngOnInit() {
    this.show = !this.show;
  }

  viewCat(cat: string) {
    this.cat = cat;
    console.log(cat);
    this.CatUrl = 'https://www.themealdb.com/api/json/v1/1/filter.php?c='+this.cat;
    this.show = true;
    this.getRes2();
    this.getReceipe2();
  }

  viewMeal(resp: string) {
    this.resp = resp;
    console.log(resp);
    this.RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
    this.show = true;
    this.getRes3();
    this.getReceipe3();
  }

  
}