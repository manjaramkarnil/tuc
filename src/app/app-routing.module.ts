import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import { FormComponent } from './shared/component/form/form.component';
import { DetailsComponent } from './shared/component/details/details.component';
import { CourseComponent } from './shared/component/course/course.component';
import { ReagisterComponent } from './shared/component/reagister/reagister.component';
import { OfflineComponent } from './shared/component/offline/offline.component';
import { NewcandidateComponent } from './shared/component/newcandidate/newcandidate.component';

const routes: Routes = [
  {path : '',component : DashboardComponent},
  {path : 'detail', component : DetailsComponent},
  {path : 'form',component : FormComponent},
  {path : 'course',component : CourseComponent},
  {path : 'ragister',component : ReagisterComponent},
    {path : 'Ofline',component : OfflineComponent},
    {path : 'newstudent',component : NewcandidateComponent}
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
