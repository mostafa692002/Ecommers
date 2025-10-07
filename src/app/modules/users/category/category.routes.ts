import { Routes } from '@angular/router';





export const CATEGORY_ROUTES:Routes=[
    {path:'categories',loadComponent:()=>import('./pages/category/category').then((c) => c.Category),title:"category"},

]
