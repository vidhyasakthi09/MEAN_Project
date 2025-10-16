import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Routes, ActivatedRoute, Params, Router } from '@angular/router';
import { FormGroup, FormControl, FormArray, Validators } from '@angular/forms';


@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.component.html',
  styleUrls: ['./view-profile.component.css']
})
export class ViewProfileComponent implements OnInit {

    user :  any = {};

    id: number = 0;
  editMode = false;
  recipeForm!: FormGroup;

   public fetchUsers() {
    return this.http.get("http://localhost:3000/profile", { withCredentials: true })
}

  constructor(private http: HttpClient, private route: ActivatedRoute,
    private router: Router) {
    this.getUser();
  }


  
  getUser() {
    this.fetchUsers().subscribe(user => {
    this.user = user
    console.log(user);

    })
  }

  ngOnInit() { 
   
  }

  

}
