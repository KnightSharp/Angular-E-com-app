import { Injectable, Service, signal } from '@angular/core';
import { cartItem } from '../../models/CartItem';
import { Product } from '../../models/product';
 
@Injectable({
  providedIn: 'root'
})
export class CartService {

    items = signal<cartItem[]>([]);

    addToCart(product: Product) {
        this.items.update(items => {
            const existingItem = items.find(item => item.product.id === product.id);
            if (existingItem) {
                return items.map(item =>
                    item.product.id === product.id
                        ? { product, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...items, { product, quantity: 1 }];
        });
    }

    removeFromCart(productId: number) {
        const updatedItems = this.items().filter(item => item.product.id !== productId);
        this.items.set(updatedItems);
    }

    removeOneFromCart(productId: number, product: Product) {
        this.items.update(items =>
            items
                .map(item =>
                    item.product.id === productId
                        ? { product, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    }

    clearCart() {
        this.items.set([]);
    }
    
 }
