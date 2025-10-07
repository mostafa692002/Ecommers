import { RouterLink } from '@angular/router';
import { product } from './../../models/product';
import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  @Input() product: product = {} as product;
  @Output() addToCart:EventEmitter <string>=new EventEmitter<string>()


  onAddTocart(){
    this.addToCart.emit(this.product._id)
  }
}
