import { Injectable, Service, signal } from '@angular/core';
import { cartItem } from '../../models/CartItem';
import { Product } from '../../models/product';
 
@Injectable({
  providedIn: 'root'
})
export class CartService {

    items = signal<cartItem[]>([]);

    addToCart(product : Product) {
        const currentItems = this.items();
        const existingItem = currentItems.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            currentItems.push({ product, quantity: 1 });
        }
        this.items.set([...currentItems]);
    }

    removeFromCart(productId: number) {
        const updatedItems = this.items().filter(item => item.product.id !== productId);
        this.items.set(updatedItems);
    }

    clearCart() {
        this.items.set([]);
    }
    
 }
