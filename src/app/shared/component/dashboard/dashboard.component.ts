import { Component, inject, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { istd } from '../../model/module';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DetailsComponent } from '../details/details.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  
  StdArr ! : istd[] 
    
  constructor(private _stdserv : PostService , private _matdilog : MatDialog) { }

  ngOnInit(): void {
    this._stdserv.fetchAll()
    .subscribe({
      next : data =>{
        console.log(data);
        this.StdArr = data
       
        
      },error : err =>{
        console.log(err);
        
      }
    })
  }

  Ondetail(student : istd){
   
    let config = new MatDialogConfig()
    config.width = '900px',
    // config.height = '400px'
    config.data = student
     this._matdilog.open(DetailsComponent,config)

  }

}
