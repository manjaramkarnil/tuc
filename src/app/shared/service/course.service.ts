import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Icours } from '../model/module';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  
  CORSE_URL  = `${environment.courseUrl}/courses.json`

  constructor(private _http : HttpClient) { }

  fetchAll():Observable<Array<Icours>>{
     return this._http.get<Icours>(this.CORSE_URL)

     .pipe(
      shareReplay(),

      map((obj : any)=>{
        let courseArr = []
        for(const key in obj) {
          courseArr.push({...obj[key],id:key})
            
        }
        return courseArr
     
        
      })
     )
  }

  updatecourse(obj : Icours):Observable<Icours>{
    let updatecours = `${environment.courseUrl}/courses/${obj.id}.json`
    return this._http.patch<Icours>(updatecours,obj)

  }


}
