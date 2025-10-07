import { UserLayout } from './layouts/user-layout/user-layout';
import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { authGuard } from './core/guards/auth-guard';
import { isLoggedInGuard } from './core/guards/is-logged-in-guard';


export const routes: Routes = [
    {
    path:"",
    loadChildren:()=>import('./modules/users/users.routes').then((m)=>m.User_ROUTES),
    canActivate:[authGuard]
},
{
    path:"",
    loadChildren:()=>import('./modules/auth/auth.routes').then((m)=>m.AUTH_ROUTES),
    canActivate:[isLoggedInGuard]

},

{
    path:"**",
    loadComponent:()=>import('./shared/components/not-found/not-found').then((m)=>m.NotFound )
}


];
