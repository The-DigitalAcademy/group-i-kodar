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
  errorMsg: any;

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

    //GET ERROR, IF IT EXISTS

    if( !formData.phone_number || !formData.password || !formData.confirm_password ) {
      // this.errors.push("All fields are required")
      this.errorMsg = 'All fields are required'

      } else if( formData.phone_number.length < 10 ) {
      // this.errors.push("Phone number must be at least 10 digits")
      this.errorMsg = 'Phone number must be at least 10 digits'

        } else if( !isNumbersOnly ) {
          // this.errors.push("Phone number must consist of only numbers")
          this.errorMsg = 'Phone number must consist of only numbers'

        } else if( formData.password.length < 8) {
        // this.errors.push("Password must be at least 8 characters")
        this.errorMsg = "Password must be at least 8 characters"

       } else if ( formData.password !== formData.confirm_password ) {
         // this.errors.push("The Two Passwords do not match")
          this.errorMsg = "The Two Passwords do not match"
      } else {
      
        // THERE ARE NO ERRORS
        this.signupService.signUp(formData).subscribe((res) => {
          this.msg = res;
          alert("User "+this.msg.phone+" created.")
          this.toast.show("User "+this.msg.phone+" created.")
          this.router.navigateByUrl('signin');
            console.log(res)
            this.toast.show("Successfully registered")
          })

          this.toast.success('success')
      }
  }
}
