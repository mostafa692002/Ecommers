import { inject } from '@angular/core';
import { AuthServices } from './../../modules/auth/services/auth.services';
import { HttpInterceptorFn } from '@angular/common/http';

export const authEnterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const authServices=inject(AuthServices)
  const token=authServices.getToken()
  if (req.url.includes('cart')||req.url.includes('order')) {
     if (token) {
    req=req.clone({
      setHeaders:{token}
    })
  }
  }
 
  return next(req);
};
