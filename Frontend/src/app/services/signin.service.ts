import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SigninService {

  constructor(private http: HttpClient) { }

  signIn(data: any) {
    // return this.http.post<any>("http://localhost:4318/auth/login", data).pipe(map((res => {
    //   return res;
    // })))
    return this.http.post<any>('http://localhost:4318/auth/login', data)
  }
}
