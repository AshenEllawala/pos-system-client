import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {CookieManagerService} from './cookie-manager.service';
import {environment} from '../../environments/environment.development';
import {Observable} from 'rxjs';

export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
}

export interface ProductResponse {
  message: string;
  data?: Product;
  dataList?: Product[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private cookieManager = inject(CookieManagerService);
  private baseUrl = environment.baseUrl + '/api/v1/products';

  private getHeaders(): HttpHeaders {
    // Use the same cookie name used across the app ('token')
    const token = this.cookieManager.getToken('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  public createProduct(product: Product): Observable<ProductResponse> {
    return this.http.post<ProductResponse>(
      `${this.baseUrl}/create`,
      product,
      { headers: this.getHeaders() }
    );
  }

  public updateProduct(id: string, product: Product): Observable<ProductResponse> {
    return this.http.put<ProductResponse>(
      `${this.baseUrl}/update/${id}`,
      product,
      { headers: this.getHeaders() }
    );
  }

  public deleteProduct(id: string): Observable<ProductResponse> {
    return this.http.delete<ProductResponse>(
      `${this.baseUrl}/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }

  public findProductById(id: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.baseUrl}/find-by-id/${id}`,
      { headers: this.getHeaders() }
    );
  }

  public loadAllProducts(): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.baseUrl}/load-all`,
      { headers: this.getHeaders() }
    );
  }
}
