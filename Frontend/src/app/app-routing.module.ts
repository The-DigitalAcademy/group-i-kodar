import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SignupComponent } from './components/signup/signup.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { SigninComponent } from './components/signin/signin.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: '',redirectTo:'landing',pathMatch:'full'},
  { path: 'signup', component: SignupComponent },
  { path: 'signin', component: SigninComponent},
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard]},
  {path: '',redirectTo:'landing',pathMatch:'full'},
  {path: 'landing',component:LandingPageComponent},
  {path: 'signin', component: SigninComponent},
  {path: 'profile', component: UserProfileComponent, canActivate: [AuthGuard]},
  {path: '**', redirectTo: 'landing'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
