import { Component, inject } from '@angular/core';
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
    
      form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });


  onSubmit(){
    console.log(this.form.getRawValue());
    if(this.form.invalid) return; // return 

    //fake token 
    localStorage.setItem('auth_token','faketoken'); // fake token 
    this.router.navigate(['/admin']);
    

  }


}
