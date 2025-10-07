import { inject } from '@angular/core';
import { AuthServices } from './../../modules/auth/services/auth.services';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const authServices = inject(AuthServices)
  const router=inject(Router)
  if (authServices.isLoggedin()) {
    return true;
  } else {
    router.navigate(['/login'])
    return false;
  }
};
