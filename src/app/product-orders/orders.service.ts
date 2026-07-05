import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from './orders.model';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private http = inject(HttpClient);

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>('https://jsonplaceholder.typicode.com/posts');
  }

  getSelectedOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`https://jsonplaceholder.typicode.com/posts/${id}`);
  }

  createOrder(order: Omit<Order, 'id'>): Observable<Order> {
    return this.http.post<Order>(`https://jsonplaceholder.typicode.com/posts`, order);
  }
}
