import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  public isAuthenticated() : boolean{
      const authToken = localStorage.getItem('token')

      if(authToken){
        return true
      }

      return false
  }

}
