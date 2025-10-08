import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-newcandidate',
  templateUrl: './newcandidate.component.html',
  styleUrls: ['./newcandidate.component.scss']
})
export class NewcandidateComponent implements OnInit {
 newStudentArr : any[] = [];
  constructor(private _getdata  : PostService) { }

  ngOnInit(): void {
    this._getdata.LocalDataGet$.subscribe(
      res =>{
        
        this.newStudentArr = res
        console.log(this.newStudentArr);
        
        
      }
    )
  }

}
