import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../service/post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {
   
  PostForm !: FormGroup;
  private _postserv = inject(PostService)
  private _router = inject(Router)

  constructor( private fb : FormBuilder ) {
   this.creatform()
   }

  ngOnInit(): void {

  }
 creatform(){
     this.PostForm = this.fb.group({
      name : ["" ,Validators.required],
      lname : ["",Validators.required],
      villege : ["",Validators.required],
      education : ["",Validators.required],
      img : ["",Validators.required],
      lpa : ["",Validators.required],
      email : ["",Validators.required],
      office : ["",Validators.required],
      work : ["",Validators.required],
      position : ["",Validators.required],
      LinkDin : ["",Validators.required]


    })
  }

  Onform(){
    
      let val = this.PostForm.value;
      console.log(val);
      this._postserv.Addpost(val)
      .subscribe(res=>{
        console.log(res);
        this._router.navigate([''])
        
      })
      
    


    
  }

  OnfileChange(eve : any){

  }
}
