import { Component, Inject, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../service/post.service';
import { istd } from '../../model/module';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {

stdDetil !: istd[]

  private _route = inject(ActivatedRoute)
  private _router = inject(Router)
  constructor(private _details : PostService, @Inject(MAT_DIALOG_DATA)
   public _Istd:any , private _dilogRef : MatDialogRef<DetailsComponent>) { }

  ngOnInit(): void {
    this.stdDetil = this._Istd
    
  }
Matdilogclose(){
this._dilogRef.close()
}

}
