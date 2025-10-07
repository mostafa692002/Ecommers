import { Route } from "@angular/router";
import path from "path";

export const ORDER_ROUTES:Route[] = [
    {
        path: 'address/:id',
        loadComponent: () => import('./pages/adress.page/adress.page').then(m => m.AdressPage),title:'Address'
    }
];