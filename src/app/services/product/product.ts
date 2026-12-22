 import { Product } from '../../models/product';
 import { Observable, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' }) 
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);      
  }

  updateStock(productId: number, newStock: number): Observable<Product> {
    const url = `${this.apiUrl}/${productId}`;
    return this.http.patch<Product>(url, { stock: newStock });
  }

  restoreStock(productId: number, quantity: number): Observable<Product> {
    const url = `${this.apiUrl}/${productId}`;
    return this.http.get<Product>(url).pipe(
      switchMap(product =>
        this.updateStock(productId, product.stock + quantity),
      ),
    );
  }
}
 

