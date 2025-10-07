import { product } from './../../models/product';
import { ProductServices } from './../../services/products.service';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detils',
  imports: [],
  templateUrl: './product-detils.html',
  styleUrl: './product-detils.scss'
})
export class ProductDetils {
  id:any
  product:product={} as product

  private readonly activatedRoute= inject(ActivatedRoute)
  private readonly ProductServices= inject(ProductServices)


  ngOnInit(): void {
  this.getId()
  this.getProductById()
}

getId(){
  this.activatedRoute.paramMap.subscribe({
    next:(valu)=>{this.id=valu.get('id')}
  })
}

getProductById(){
  this.ProductServices.getProductById(this.id).subscribe({
    next:(res)=>{
      console.log(res);
      this.product = res.data
    }
  })
}

}
