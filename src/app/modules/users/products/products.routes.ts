
import {  Routes } from "@angular/router";

export const Products_ROUTES:Routes=[
    {path:'products',loadComponent:()=>import('./pages/products/products').then((c) => c.Products),title:"products"},
    {path:'product-detils/:id',loadComponent:()=>import('./pages/product-detils/product-detils').then((c) => c.ProductDetils),title:"product-detils"},




]