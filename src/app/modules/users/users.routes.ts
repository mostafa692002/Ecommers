
import {  Routes } from "@angular/router";
import { UserLayout } from "../../layouts/user-layout/user-layout";
import { Products_ROUTES } from "./products/products.routes";
import { Cart_ROUTES } from "./Cart/cart.routes";
import { ORDER_ROUTES } from "./orders/orders.routes";
import { HOME_ROUTES } from "./Home/home.routes";
import { CATEGORY_ROUTES } from "./category/category.routes";
import { BRANDS_ROUTES } from "./Brands/brands.route";

export const User_ROUTES:Routes=[
{path:'',component:UserLayout,
    children:[
        ...HOME_ROUTES,
        ...Products_ROUTES,
        ...Cart_ROUTES,
        ...ORDER_ROUTES,
        ...CATEGORY_ROUTES,
        ...BRANDS_ROUTES
        
    ]
}
]