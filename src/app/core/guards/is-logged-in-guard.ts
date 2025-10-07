import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../../modules/auth/services/auth.services';

export const isLoggedInGuard: CanActivateFn = (route, state) => {
    const authServices = inject(AuthServices)
  const router=inject(Router)
  if (authServices.isLoggedin()) {
    router.navigate(['/login'])
    return false;
  } else {
    
    return true;
  }
};
