import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { AuthServices } from '../../../auth/services/auth.services';

@Injectable({
  providedIn: 'root'
})
export class OrderServices {
   constructor(private http:HttpClient,private authServices:AuthServices){}



creatOrder(cartId:string,shippingAddress:{details:string,phone:string,city:string}):Observable<any>{
  console.log(cartId,shippingAddress);
  const returnUrl='?url=http://localhost:4200'
  
 return this.http.post(environment.apiUrl +'orders/checkout-session/'+cartId+returnUrl,{
    shippingAddress
  },{
    headers:{
      token:this.authServices.getToken()!
    }
  })
}
}
