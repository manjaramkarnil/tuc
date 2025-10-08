import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';

import { FormComponent } from './shared/component/form/form.component';
import { ReactiveFormsModule } from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http'
import { MaterialModule } from './shared/model/material/material.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DetailsComponent } from './shared/component/details/details.component';
import { CourseComponent } from './shared/component/course/course.component';
import { AuthInterceptor } from './shared/service/auth.interceptor';
import { CoursCardComponent } from './shared/component/course/cours-card/cours-card.component';
import { CorsDetailComponent } from './shared/component/course/cors-detail/cors-detail.component';
import { CourseEditComponent } from './shared/component/course/course-edit/course-edit.component';
import { ReagisterComponent } from './shared/component/reagister/reagister.component';
import { OfflineComponent } from './shared/component/offline/offline.component';
import { NewcandidateComponent } from './shared/component/newcandidate/newcandidate.component';


@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
  
    FormComponent,
       DetailsComponent,
       CourseComponent,
       CoursCardComponent,
       CorsDetailComponent,
       CourseEditComponent,
       ReagisterComponent,
       OfflineComponent,
       NewcandidateComponent,
     
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    MaterialModule,
    BrowserAnimationsModule
  ],
  providers: [{
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
