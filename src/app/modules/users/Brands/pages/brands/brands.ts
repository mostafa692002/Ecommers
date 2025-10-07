import { BrandService } from './../../services/brand.service';
import { brandI } from './../../models/brands.interface';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.html',
  styleUrl: './brands.scss'
})
export class Brands {
  brands: brandI[] =[]
  private readonly brandService=inject(BrandService)

  getAllBrands() {
  this.brandService.getAllBrands().subscribe({
      next: (res) => {
        
        this.brands=res.data
        
      }
    });
  }
  ngOnInit(): void {
 this.getAllBrands()
    
  }
}
