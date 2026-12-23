import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule,CommonModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

   loginForm = new FormGroup({
    email: new FormControl('phanith@gmail.com', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required,Validators.minLength(6)] }),
  });

  onSubmit() {
     if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched(); // Forces all validation errors to display
    return;
  }
    if (this.loginForm.valid) {
      console.log(this.loginForm.getRawValue());
    }
    else{
       this.loginForm.markAllAsTouched();
  
    }
  }
}
