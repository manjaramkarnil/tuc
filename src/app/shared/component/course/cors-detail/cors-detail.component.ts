import { Dialog } from '@angular/cdk/dialog';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Icours } from 'src/app/shared/model/module';

@Component({
  selector: 'app-cors-detail',
  templateUrl: './cors-detail.component.html',
  styleUrls: ['./cors-detail.component.scss']
})
export class CorsDetailComponent implements OnInit {
 
  courseData ! : Icours

  constructor(@Inject(MAT_DIALOG_DATA) private course : Icours ) { 
  this.courseData = course
  }

  ngOnInit(): void {
   
    
  }

}
