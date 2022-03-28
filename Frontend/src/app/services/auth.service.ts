import { Injectable } from '@angular/core';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) { }

  public isAuthenticated() : boolean{
      const authToken = localStorage.getItem('token')

      if(authToken){
        return true
      }

      return false
  }

  logout() {
    localStorage.removeItem('token')
    this.router.navigate(['/landing'])
  }

}
