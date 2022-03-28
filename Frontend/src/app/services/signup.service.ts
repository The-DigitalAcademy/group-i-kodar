
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Users } from '../models/users/users.model';

const baseurl = 'http://localhost:4318';

@Injectable({
  providedIn: 'root'
})



export class SignupService {

  constructor(private http: HttpClient) { }

  // register(mobileNumber: string, password: string): Observable<any> {
  //   return this.http.post(baseurl + 'signup', {
  //     mobileNumber,
  //     password
  //   });
  // }



  signUp(registerObj:any){
     return this.http.post<any>(baseurl+'/auth/register', registerObj, {
       withCredentials: true
     });
  }

}
