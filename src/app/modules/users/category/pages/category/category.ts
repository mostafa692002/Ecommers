import { Data } from './../../../Cart/models/cart.interface';
import { CategoryService } from './../../services/category.service';
import { Component, inject } from '@angular/core';
import { Categoryi } from '../../../Home/models/category.interface';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.scss'
})
export class Category {
  categoryes: Categoryi[] =[]
  private readonly CategoryService=inject(CategoryService)

  getAllCategores() {
  this.CategoryService.getAllCategories().subscribe({
      next: (res) => {
        
        this.categoryes=res.data
        
      }
    });
  }
  ngOnInit(): void {
 this.getAllCategores()
    
  }
}


