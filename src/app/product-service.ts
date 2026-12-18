import { Service, signal } from '@angular/core';

@Service()
export class ProductService {

     private _products = signal([
    { id: 1, name: 'Product 1', price: 100,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
    { id: 2, name: 'Product 2', price: 200,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
    { id: 3, name: 'Product 3', price: 300,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
    { id: 4, name: 'Product 4', price: 400,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
    { id: 5, name: 'Product 5', price: 500,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
    { id: 6, name: 'Product 5', price: 500,image:"https://cdn.sandberg.world/products/images/lg/126-45_lg.jpg" },
  ]);

  public products = this._products.asReadonly();


  
  
}
