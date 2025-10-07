import { Routes } from '@angular/router';





export const BRANDS_ROUTES:Routes=[
    {path:'brands',loadComponent:()=>import('./pages/brands/brands').then((c) => c.Brands),title:"brands"},

]
