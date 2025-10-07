import { Route } from "@angular/router";
import path from "path";

export const HOME_ROUTES:Route[] = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {
        
        path: 'home',
        loadComponent: () => import('./pages/home.page/home.page').then(m => m.HomePage),title:'Home'
    }
];