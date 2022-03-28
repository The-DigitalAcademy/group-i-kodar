import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SigninService } from 'src/app/services/signin.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent implements OnInit {
formValue !: FormGroup;
error: string = '';

  constructor(private formBuilder: FormBuilder, private signinService: SigninService, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.formValue = this.formBuilder.group({
      phone_number: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

signIn() {

  const data: any ={
    phone_number: this.formValue.value.phone_number,
    password: this.formValue.value.password
  }

  console.log(data)

  this.signinService.signIn(data).subscribe(res => {
    console.log(res);

    if( res.success == false ){
      this.error = res.error
    } else {
      this.error = ''

      localStorage.setItem('token', res.token)

      // REDIRECT TO DASHBOARD
      this.router.navigate(['/dashboard']);
    }

  })

}
}
