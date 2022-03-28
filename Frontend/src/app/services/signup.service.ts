
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Users } from '../models/users/users.model';

const baseurl = 'http://0.0.0.0:4318/auth/register';

@Injectable({
  providedIn: 'root'
})
export class SignupService {

  constructor(private http: HttpClient) { }

  register(mobileNumber: string, password: string): Observable<Users> {
    return this.http.post(baseurl + 'signup', {
      mobileNumber,
      password
    });
  }

  signUp(registerObj:any){
    this.http.post(baseurl+'/auth/register',registerObj)
      .subscribe((res) =>{
      console.log(res);
    })
     return this.http.post(baseurl+'/auth/register',registerObj);

  }

}
