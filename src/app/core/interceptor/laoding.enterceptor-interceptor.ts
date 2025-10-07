import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const laodingEnterceptorInterceptor: HttpInterceptorFn = (req, next) => {
const spinnerService = inject(NgxSpinnerService);
    spinnerService.show('spinner1');




  return next(req).pipe(finalize(()=>{
      spinnerService.hide('spinner1');

  }));
};
