import { Component, OnInit } from '@angular/core';
import { LoderService } from './shared/service/loder.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'tuc';
  istrue : boolean = true
  isLoder !: boolean 

  constructor(private _loder : LoderService){}

  ngOnInit(): void {

    this._loder.loder$
    .subscribe(res =>{
       this.isLoder = res
    })
    
  }

}
