import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Icours } from 'src/app/shared/model/module';
import { CorsDetailComponent } from '../cors-detail/cors-detail.component';
import { CourseEditComponent } from '../course-edit/course-edit.component';

@Component({
  selector: 'app-cours-card',
  templateUrl: './cours-card.component.html',
  styleUrls: ['./cours-card.component.scss']
})
export class CoursCardComponent implements OnInit {
 @Input() getcourse !: Icours 
  constructor(private _matdilog : MatDialog) { }

  ngOnInit(): void {
  }

  Onview(){
    let matconfig = new MatDialogConfig
    matconfig.width = '600px',
    matconfig.data = this.getcourse;
     matconfig.width = '700px'
  matconfig.height = '400px'
  const matref = this._matdilog.open(CorsDetailComponent,matconfig)
  matref.afterClosed()
  }

  OnEdit(){
    let matdilogconfi = new MatDialogConfig;
    matdilogconfi.width = '700px',
   matdilogconfi.height = '400px',
   matdilogconfi.data = this.getcourse;
   const matref = this._matdilog.open(CourseEditComponent ,matdilogconfi)



  }

}
