import { Component } from '@angular/core';
import { Products } from "../../../products/pages/products/products";
import { MainSlider } from "../../components/main-slider/main-slider";
import { CategorySlider } from "../../components/category-slider/category-slider";

@Component({
  selector: 'app-home.page',
  imports: [Products, MainSlider, CategorySlider],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePage {

}


