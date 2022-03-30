import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SigninService {

  //base url
  BASEURL:string = environment.BASEURL;
  
  constructor(private http: HttpClient) { }

  signIn(data: any) {
    return this.http.post<any>('http://localhost:4318/auth/login', data, {
      withCredentials: true
    })
  }
}
