import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

interface ProductModel {
  id: number;
  title: string;
  price: 55.99;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  private http = inject(HttpClient);

  //oninit to fetch data

  products = signal<ProductModel[]>([]);

  error = signal('');
  private url = "http://localhost:3000";

  ngOnInit(){
    this.fetchProduct();
  }

  fetchProduct(){
     this.http.get<ProductModel[]>(`${this.url}/products`).subscribe({
      next: (data) => {
        this.products.set(data);
        console.log("data", data);
      },
      error: (err) => this.error.set(`${err}`)
    });
  }

  onDelete(id:number){
    this.http.delete(`${this.url}/products/${id}`).subscribe({
        next: (data) => {
          //refresh the data by fetch product again 
          this.products.update((products)=> products.filter((product)=> product.id != id));
        console.log("Data", data);
      },
      error: (err) => this.error.set(`${err}`)
    });
  }


  
}
