import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-reagister',
  templateUrl: './reagister.component.html',
  styleUrls: ['./reagister.component.scss']
})
export class ReagisterComponent implements OnInit {
registation ! : FormGroup
  constructor(private _fb : FormBuilder , private _getdataservice : PostService){
    this.createform()
  }
     createform(){
        this.registation = this._fb.group({
           Name : ["",Validators.required],
      Email : ["",Validators.required],
      contact :  ["",Validators.required],
     
      Education :    ["",Validators.required],
    
        })
    
       }
   

  ngOnInit(): void {
  }

  get f(){
    return this.registation.controls
  }

Onform(){
  if(this.registation.valid){
    let val = this.registation.value
  
   let val2 =  localStorage.setItem("newStudent",JSON.stringify(val))
    this._getdataservice.LocalDataGet$.next(val)
    this.registation.reset()
  }

}
 

}


