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
      phone_number:['', Validators.required],
      password:['',[Validators.required,Validators.minLength(8)]],
      confirm_password: ['', Validators.required]
    });
  }
  
  onSubmit(){
    console.log(this.signUpForm)
    
    //GET ERROR, IF IT EXISTS
    

    console.log('form value', this.signUpForm.value);

    const formData = this.signUpForm.value;

    console.log(formData)

    const reg = new RegExp('^[0-9]*$');
    const isNumbersOnly = reg.test(formData.phone_number)

    if( !formData.phone_number || !formData.password || !formData.confirm_password ) {
      this.errorMsg = 'All fields are required'

      } else if( formData.phone_number.length < 10 ) {
      this.errorMsg = 'Phone number must be at least 10 digits'

        } else if( !isNumbersOnly ) {
          this.errorMsg = 'Phone number must consist of only numbers'

        } else if( formData.password.length < 8) {
        this.errorMsg = "Password must be at least 8 characters"

       } else if ( formData.password !== formData.confirm_password ) {
          this.errorMsg = "The Two Passwords do not match"
      } else {
      
        // THERE ARE NO ERRORS

        this.signupService.signUp(formData).subscribe((res) => {
          this.msg = res;
          this.toast.show("User "+this.msg.phone+" created.")
          
          if( res.success ){
            this.router.navigateByUrl('landing');
          }

        })

          this.toast.success('success')
      }

  }

}
