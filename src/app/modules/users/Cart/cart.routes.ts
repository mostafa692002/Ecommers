import { Routes } from '@angular/router';





export const Cart_ROUTES:Routes=[
    {path:'cart',loadComponent:()=>import('./pages/cart-list/cart-list').then((c) => c.CartList),title:"cart"},

]
