import { Component, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

declare var componentHandler: any;

@Component({
  selector: 'app-bookmarkwall',
  templateUrl: './bookmarkwall.component.html',
  styleUrls: ['./bookmarkwall.component.scss']
})
export class BookmarkwallComponent implements OnInit, AfterViewInit {
  
  user: any = { bookmarks: [] }; // Initialize with empty bookmarks array
  res3: any = {};
  resp: string = "";
  private RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;

  public fetchUsers() {
   return this.http.get("http://localhost:3000/profile", { withCredentials: true })
}

 constructor(private http: HttpClient) {
   this.getUser();
 }

 ngAfterViewInit() {
   // Upgrade MDL components after view initialization
   if (typeof componentHandler !== 'undefined') {
     componentHandler.upgradeDom();
   }
 }

 getUser() {
   this.fetchUsers().subscribe({
     next: (user) => {
       this.user = user;
       // Upgrade MDL after data is loaded
       setTimeout(() => {
         if (typeof componentHandler !== 'undefined') {
           componentHandler.upgradeDom();
         }
       }, 100);
     },
     error: (error) => {
       console.error('Error loading user profile:', error);
       // Redirect to login if not authenticated
       if (error.status === 401 || error.status === 404) {
         alert('Please log in to view bookmarks');
         window.location.href = '/login';
       } else {
         this.user = { bookmarks: [] }; // Set empty bookmarks on error
       }
     }
   });
 }

 MealDisplay(resp: string) {
  this.resp = resp;
  console.log(resp);
  this.RespUrl = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='+this.resp;
  const catg1 = document.getElementById('catg1');
  const catgN = document.getElementById('catgN');
  if (catg1) catg1.style.display = "none";
  if (catgN) catgN.style.display = "block";
  this.getRes3();
  this.getReceipe3();
}

getRes3() {
  return this.http.get(this.RespUrl, { withCredentials: true })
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

 ngOnInit() { }

}
