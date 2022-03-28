import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SignupService } from 'src/app/services/signup.service';
import { ToastrService } from 'ngx-toastr';
import { Users } from 'src/app/models/users/users.model';
 

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  msg:any;
  signUpForm !: FormGroup;
  errors: any = [];
  errorMsg: string = '';

  constructor(private formBuilder : FormBuilder, private router: Router, private signupService: SignupService, private toast : ToastrService) { }

  get phone() {
    return this.signUpForm.get('phone');
  }

  get password() {
    return this.signUpForm.get('password');
  }


  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      phone_number:['', [Validators.required, Validators.minLength(10)]],
      password:['',[Validators.required,Validators.minLength(8)]],
      confirm_password: ['', [Validators.required,Validators.minLength(8)]]
    },

    {
      validator: [this.confirmPasswordMatch('password', 'confirm_password')]
    }

    
    );
  }

  // CONFIRM PASSWORD VALIDATOR
  confirmPasswordMatch(controlName: string, matchingControlName: string) {

      return (formGroup: FormGroup) => {
          const control = formGroup.controls[controlName]
          const matchingControl = formGroup.controls[matchingControlName]

          // SET AN ERROR ON macthingControl if validation fails
          if( control.value !== matchingControl.value ) {
            matchingControl.setErrors({ confirmPasswordMatch: true })
          } else {
            matchingControl.setErrors(null)
          }

      }

  }

  onSubmit(){

    console.log(this.signUpForm);
    console.log('form value', this.signUpForm.value);

    const formData = this.signUpForm.value;

    console.log(formData);

    //Regular expression
    const reg = new RegExp('^[0-9]*$');
    const isNumbersOnly = reg.test(formData.phone_number);

      
        // IF THERE ARE NO ERRORS
        if(this.signUpForm.valid){

          this.signupService.signUp(formData).subscribe((res) => {
            this.msg = res;

            
            console.log('response:', res)
            this.toast.show("User "+this.msg.phone+" created.")          
            if( res.success ){
              localStorage.setItem('token', res.token)
              this.router.navigateByUrl('dashboard');
              this.toast.success('success')
               } else {
                this.errorMsg = res.error
               }
          })

        }
       
    
}


}
