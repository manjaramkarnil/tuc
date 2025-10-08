import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { delay, map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { istd } from '../model/module';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  BASE_URL : string = `${environment.baseUrl}/std.json`

  LocalDataGet$ : Subject<[]> = new Subject()

  constructor( private _http : HttpClient) { }

  fetchAll():Observable<Array<istd>>{
    return this._http.get<istd>(this.BASE_URL)
    .pipe(
    
      map((obj : any)=>{
        let stdArr = []
        for (const key in obj){
          stdArr.push({...obj[key],id:key})
        }
          
        return stdArr

      })
    )

  }

  // Addpost(stdObj : istd): Observable<istd>{
  //   return this._http.post<istd>(this.BASE_URL,stdObj)
  // }
  Addpost(obj : istd) : Observable<istd>{
    return this._http.post<istd>(this.BASE_URL,obj)
  }
  
}
