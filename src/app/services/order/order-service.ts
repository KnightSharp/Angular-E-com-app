import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { NewOrder, Order } from '../../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/orders';

  createOrder(order: NewOrder): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, order);
  }

  getOrdersForUser(userId: string): Observable<Order[]> {
    return this.http
      .get<Order[]>(this.apiUrl)
      .pipe(map(orders => orders.filter(order => order.userId === userId)));
  }
}
