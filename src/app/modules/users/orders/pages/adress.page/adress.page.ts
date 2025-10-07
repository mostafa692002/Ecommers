import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ErrorsMsg } from '../../../../../shared/components/errors-msg/errors-msg';
import { OrderServices } from '../../services/order.services';

@Component({
  selector: 'app-adress.page',
  imports: [ReactiveFormsModule, ErrorsMsg],
  templateUrl: './adress.page.html',
  styleUrl: './adress.page.scss'
})
export class AdressPage {
  errorMsge: string = '';
  adressForm!: FormGroup;
  isLoading: boolean = false;
  isShowPassword: boolean = true;
  cartId:string=''


  private readonly orderServices = inject(OrderServices);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly toastr=inject(ToastrService)


  ngOnInit(): void {
 this.activatedRoute.paramMap.subscribe((res)=>{
 this.cartId= res.get('id')!
 })
 this.formInit()
    
  }
  
  
  formInit() {
    this.adressForm = this.fb.group({
      details: ['', [Validators.required, ]],
      phone: ['',[Validators.required,],],
      city: ['', [Validators.required,]],

    });
  }

  getValues() {
    if (this.adressForm.valid) {
      this.isLoading = true;
     
      this.orderServices.creatOrder(this.cartId,this.adressForm.value).subscribe({
        next: (res) => {
          console.log(res);
          
          if (res.status == 'success') {
            this.isLoading = false;
            open(res.session.url,'_self')
          }
        },
      
      });
    } else {
      this.adressForm.markAllAsTouched();
    }
  }
}
