import { cart } from './../../models/cart.interface';
import { CartServices } from './../../services/cart-services';
import { Component, inject, OnInit } from '@angular/core';
import { CartComponent } from "../../components/cart-component/cart-component";
import { RouterLink } from "@angular/router";
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart-list',
  imports: [CartComponent, RouterLink],
  templateUrl: './cart-list.html',
  styleUrl: './cart-list.scss'
})
export class CartList implements OnInit {
  cartDetails:cart={}as cart
  islaoded:boolean=false


private readonly cartServices=inject(CartServices)
private readonly toastr=inject(ToastrService)


ngOnInit(): void {
this.laodcartItem()

  
}


laodcartItem(){
  this.cartServices.getUserCart().subscribe({
    next:(res)=>{
      this.cartDetails=res
      this.islaoded=true
      
    }
  })
}
removeItem(productId: string){
  this.cartServices.removeItem(productId).subscribe({
    next:(res)=>{
this.toastr.error('Product Deleted!')
      this.cartDetails=res
      this.cartServices.cartCount.next(res.numOfCartItems)

    }
  })
}

updateQuntity(productId: string,count:number){
  this.cartServices.updateCart(productId,count).subscribe({
    next:(res)=>{

      this.cartDetails=res
    


    }
  })
}
clearAll(){
  this.cartServices.clearCart().subscribe({
    next:(res)=>{
this.toastr.error('Cart Cleared!')
    
      this.cartDetails=res
      this.cartServices.cartCount.next(res.numOfCartItems)

        
      
    }
  })
}

}
