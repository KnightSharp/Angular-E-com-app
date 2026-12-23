 import { Product } from '../../models/product';
 import { Observable, switchMap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' }) 
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);      
  }

  getProduct(productId: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${productId}`);
  }

  updateStock(productId: number, newStock: number): Observable<Product> {
    const url = `${this.apiUrl}/${productId}`;
    return this.http.patch<Product>(url, { stock: newStock });
  }

  takeOneFromStock(productId: number): Observable<Product> {
    return this.getProduct(productId).pipe(
      switchMap(product => {
        if (product.stock <= 0) {
          return throwError(() => new Error('Produit en rupture de stock.'));
        }

        return this.updateStock(productId, product.stock - 1);
      }),
    );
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
 

