import { AuthServices } from './../../../auth/services/auth.services';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartServices {
cartCount:BehaviorSubject<number>=new BehaviorSubject<number>(0)


  constructor(private http:HttpClient,private authServices:AuthServices){}



addToCart(productId:string):Observable<any>{
 return this.http.post(environment.apiUrl +'cart',{
    productId
  })
}
updateCart(productId:string,count:number):Observable<any>{
 return this.http.put(environment.apiUrl +`cart/${productId}`,{
    count
  })
}
getUserCart():Observable<any>{
 return this.http.get(environment.apiUrl +`cart`)
}
removeItem(productId:string):Observable<any>{
 return this.http.delete(environment.apiUrl +`cart/${productId}`)
}
clearCart():Observable<any>{
 return this.http.delete(environment.apiUrl +`cart`)
}

}
