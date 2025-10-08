import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { delay, finalize, Observable } from 'rxjs';
import { LoderService } from './loder.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private _loder : LoderService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._loder.loder$.next(true)
    return next.handle(request)
    .pipe(
    delay(2000),
      finalize(()=>{
        
        this._loder.loder$.next(false)
      })
    )
  
  }
}
