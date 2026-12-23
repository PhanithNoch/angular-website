import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-create-product',
  styleUrl: './create-product.css',
  templateUrl: './create-product.html',
})
export class CreateProduct {
  private fb = inject(NonNullableFormBuilder);
  private http = inject(HttpClient);
  form = this.fb.group({
    // Define your controls as key-value pairs here
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: ['', [Validators.required]],
    category: ['', [Validators.required]],
    image_url: ['', [Validators.required]],
  });

  onSubmit() {
    if (this.form.invalid) return;
    this.createProduct();
    console.log(this.form.getRawValue());
    
    this.form.reset();
  }


  createProduct(){
    this.http.post(`http://localhost:3000/products`,this.form.getRawValue()).subscribe({
          next: (data) => {
        console.log("Data", data);
      },
      error: (err) =>console.log(err)
    })
  }
}
