import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-admin-login',
  styleUrl: './admin-login.css',
  templateUrl: './admin-login.html',
})
export class AdminLogin {
    private fb = inject(NonNullableFormBuilder);
    private router = inject(Router);
      errorMessage = signal<string>('');

      form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });


  onSubmit(){
    console.log(this.form.getRawValue());
    if(this.form.invalid) return; // return 

    //fake token 
    const form = this.form.getRawValue();
    const email = form.email;
    const password = form.password;
    if(email == "phanith@gmail.com" && password == "123123123"){
      localStorage.setItem('auth_token','faketoken'); // fake token 
    this.router.navigate(['/admin']);
    }
    else{
      // show error messsage to the user invaid 
      this.errorMessage.set('Incorrect username or password');
      
    }
    
    

  }


}
