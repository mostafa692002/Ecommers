import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";


@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  constructor(private http: HttpClient ,private router:Router) {}

  register(data: any): Observable<any> {
    return this.http.post((environment.apiUrl+'auth/signup'),data);
  }

  login(data: any): Observable<any> {
    return this.http.post((environment.apiUrl+'auth/signin'),data);
  }

  saveToken(token:string){
    if (typeof window != 'undefined') {
      localStorage.setItem('token',token)
    }
  }
  getToken():string|null{
if (typeof window != 'undefined') {
      return localStorage.getItem('token')
    }else{
      return null
    }    

  }
  isLoggedin():boolean{
    return !!this.getToken()
  }
  decodToken(){
    try{
      const decoded = jwtDecode(localStorage.getItem('token')!);

console.log(decoded);

    }catch{
this.logout()
    }
   
  }
  logout(){
if (typeof window != 'undefined') {
this.router.navigate(['/login'])
  localStorage.clear()
}
  }
}
