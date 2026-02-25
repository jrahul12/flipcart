import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ifake } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class FakeService {

  BASE_URL: string = environment.FAKE_URL

  FAKE_URL: string = `${this.BASE_URL}/products`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<Ifake[]> {
    return this._http.get<Ifake[]>(this.FAKE_URL)
  }

  fetchById(id: number): Observable<Ifake> {
    let URL = `${this.FAKE_URL}/${id}`
    return this._http.get<Ifake>(URL)
  }

}
