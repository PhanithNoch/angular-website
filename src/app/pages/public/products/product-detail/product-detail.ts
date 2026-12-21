import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { ProductService } from '../../../../product-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
private route = inject(ActivatedRoute);
private productService = inject(ProductService);
  id = toSignal(
    this.route.paramMap.pipe(map(params => params.get('id')))
  );

  product = computed(()=> {
return this.productService.products().find((pro)=>  pro.id == Number(this.id()));;
  })

  ngOnInit(): void {
    console.log("product " + this.product());
  

    
  }


  

}
