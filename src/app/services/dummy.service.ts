import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IProduct, IProductsMain } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class DummyService {

  DUMMY_URL: string = environment.DUMMY_URL

  DUMMY: string = `${this.DUMMY_URL}/products`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IProductsMain> {
    return this._http.get<IProductsMain>(this.DUMMY)
  }

  fetchById(id: number): Observable<IProduct> {
    let URL = `${this.DUMMY}/${id}`
    return this._http.get<IProduct>(URL)
  }

}
