import { product } from './../../../products/models/product';

import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { Product } from '../../models/cart.interface';

@Component({
  selector: 'app-cart-component',
  imports: [],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.scss'
})
export class CartComponent {

  @Input() product:Product={}as Product
@Output() removeItem=new EventEmitter<string>()
@Output() updateQty=new EventEmitter<{id:string,count:number}>()


  onRemoveItem(){
this.removeItem.emit(this.product.product._id)
  }
  onChangeQty(count:number){
this.updateQty.emit({id:this.product.product._id,count})

  }
}
