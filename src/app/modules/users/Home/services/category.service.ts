import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class CategoryServices {
  constructor(private http: HttpClient) {}


  getAllCategory(): Observable<any> {
    return this.http.get(environment.apiUrl+ 'categories');
  }
}
