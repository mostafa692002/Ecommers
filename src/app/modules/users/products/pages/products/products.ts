import { CartServices } from './../../../Cart/services/cart-services';

import { log } from 'console';
import { product } from '../../models/product';
import { ProductServices } from '../../services/products.service';

import { Component, inject, OnInit } from '@angular/core';
import { ProductCard } from "../../components/product-card/product-card";
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-products',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit{
  products:product[]=[]


    ngOnInit(): void {
      this.getAllProducts()
  }
  private readonly prodactServices=inject(ProductServices)
  private readonly cartServices=inject(CartServices)
  private readonly toastr=inject(ToastrService)
  getAllProducts(){
    this.prodactServices.getAllProducts().subscribe({
      next:(res)=>{
        this.products = res.data
       
      }

    })
  }
  addToCart(id:string){
this.cartServices.addToCart(id).subscribe({
  next:(res)=>
  {
    console.log(res);
     if (res.status=='success') {

      this.cartServices.cartCount.next(res.numOfCartItems)
      this.toastr.success(res.message);
     }
    
  }
})

  }
  



  
}
