import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {CookieManagerService} from './cookie-manager.service';
import {environment} from '../../environments/environment.development';
import {Observable} from 'rxjs';

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  _id?: string;
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
  orderDate: Date;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
}

export interface OrderResponse {
  message: string;
  data?: Order;
  dataList?: Order[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);
  private cookieManager = inject(CookieManagerService);
  private baseUrl = environment.baseUrl + '/api/v1/orders';

  private getHeaders(): HttpHeaders {
    // Use the consistent cookie name 'token' for Authorization
    const token = this.cookieManager.getToken('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  public createOrder(order: Order): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(
      `${this.baseUrl}/create`,
      order,
      { headers: this.getHeaders() }
    );
  }

  public updateOrder(id: string, order: Order): Observable<OrderResponse> {
    return this.http.put<OrderResponse>(
      `${this.baseUrl}/update/${id}`,
      order,
      { headers: this.getHeaders() }
    );
  }

  public deleteOrder(id: string): Observable<OrderResponse> {
    return this.http.delete<OrderResponse>(
      `${this.baseUrl}/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }

  public findOrderById(id: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(
      `${this.baseUrl}/find-by-id/${id}`,
      { headers: this.getHeaders() }
    );
  }

  public loadAllOrders(): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(
      `${this.baseUrl}/load-all`,
      { headers: this.getHeaders() }
    );
  }

  public loadOrdersByCustomer(customerId: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(
      `${this.baseUrl}/customer/${customerId}`,
      { headers: this.getHeaders() }
    );
  }
}
