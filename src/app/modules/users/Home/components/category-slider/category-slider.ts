import { CategoryServices } from './../../services/category.service';
import { Component, inject, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Categoryi } from '../../models/category.interface';


@Component({
  selector: 'app-category-slider',
  imports: [CarouselModule],
  templateUrl: './category-slider.html',
  styleUrl: './category-slider.scss'
})
export class CategorySlider {
categoryes:Categoryi[]=[]

private readonly categoryServices=inject(CategoryServices)


 customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    autoplay:true,
    
    autoplayHoverPause:true,
    navText: ['<i class="fa-solid fa-chevron-left text-main"></i>', '<i class="fa-solid fa-chevron-right text-main"></i>'],
    responsive: {
      0: {
        items: 6
      },
      
    },
    nav: false
  }
  getAllCategores(){
    this.categoryServices.getAllCategory().subscribe({
      next:(res)=>{
        this.categoryes=res.data
        
      }
    })
  }


  ngOnInit(): void {
  this.getAllCategores()
    
  }
}
