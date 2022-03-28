import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  formValue !: FormGroup;

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.formValue = this.formBuilder.group({
      phone_number: ['', Validators.required],
      password: ['', Validators.required],
      update_number: ['', Validators.required],
      update_password: ['', Validators.required]
    });
  }
  update() {
    const data: any = {
      phone_number: this.formValue.value.phone_number,
      password: this.formValue.value.password,
        update_number: this.formValue.value.update_number,
        update_password: this.formValue.value.update_password
    }
  }

}
