import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Icours } from 'src/app/shared/model/module';
import { CourseService } from 'src/app/shared/service/course.service';

@Component({
  selector: 'app-course-edit',
  templateUrl: './course-edit.component.html',
  styleUrls: ['./course-edit.component.scss']
})
export class CourseEditComponent implements OnInit {
 corseForm ! : FormGroup

  constructor(@Inject(MAT_DIALOG_DATA) private course : Icours,private _fb : FormBuilder , private _courseservice : CourseService) {

this.createform()
this.corseForm.patchValue(course)
   }
   createform(){
    this.corseForm = this._fb.group({
       title : ["",Validators.required],
  description : ["",Validators.required],
  image :       ["",Validators.required],
  category :    ["",Validators.required],
  duration :    ["",Validators.required],

    })

   }
  

  ngOnInit(): void {
  }
  get f(){
    return this.corseForm.controls
  }

  Onform(){
    if(this.corseForm.valid){
      let val = {...this.corseForm.value,id: this.course.id}
      console.log(val);
      this._courseservice.updatecourse(val)
      
    }
  }

}
