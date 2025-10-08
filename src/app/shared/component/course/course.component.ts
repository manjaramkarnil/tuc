import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../service/course.service';
import { Icours } from '../../model/module';
import { map, Observable, timeInterval } from 'rxjs';
import { tick } from '@angular/core/testing';

@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.scss']
})
export class CourseComponent implements OnInit {

  Allcourse$ !: Observable<Array<Icours>>
  Advancedcourse$ !:  Observable<Array<Icours>>
 Beginnercourse$ !: Observable<Array<Icours>>
  

  constructor(private _cousr : CourseService) { }

  ngOnInit(): void {
    this.Allcourse$ = this._cousr.fetchAll()

    this.Beginnercourse$ = this.Allcourse$
    .pipe(
    map(res=>{
      return res.filter(c => c.category === 'Beginers')
    })
    )

   this.Advancedcourse$ = this.Allcourse$
   .pipe(
    map(res=>{
      return res.filter(c=>c.category === 'Advanced')
    })
   )
    
   
  }

}
