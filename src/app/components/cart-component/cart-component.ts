import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart-service';
import { ProductService } from '../../services/product/product';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-cart-component',
  styleUrl: './cart-component.scss',
  templateUrl: './cart-component.html',
})
export class CartComponent {
  private readonly cartService = inject(CartService);
  private readonly productService = inject(ProductService);
  private readonly productsBeingUpdated = signal(new Set<number>());

  readonly items = this.cartService.items;
  readonly total = computed(() =>
    this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  );

  isUpdating(productId: number): boolean {
    return this.productsBeingUpdated().has(productId);
  }

  addItem(productId: number) {
    if (this.isUpdating(productId)) {
      return;
    }

    this.setUpdating(productId, true);
    this.productService.takeOneFromStock(productId).subscribe({
      next: product => {
        this.cartService.addToCart(product);
        this.setUpdating(productId, false);
      },
      error: (error: unknown) => {
        this.setUpdating(productId, false);
        if (error instanceof Error && error.message === 'Produit en rupture de stock.') {
          alert(error.message);
          return;
        }

        console.error('Impossible de diminuer le stock du produit.', error);
        alert('Impossible d’ajouter cet article. Réessayez.');
      },
    });
  }

  removeItem(productId: number) {
    if (this.isUpdating(productId)) {
      return;
    }

    const item = this.items().find(cartItem => cartItem.product.id === productId);
    if (!item) {
      return;
    }

    this.setUpdating(productId, true);
    this.productService.restoreStock(productId, 1).subscribe({
      next: product => {
        this.cartService.removeOneFromCart(productId, product);
        this.setUpdating(productId, false);
      },
      error: (error: unknown) => {
        this.setUpdating(productId, false);
        console.error('Impossible de restaurer le stock du produit.', error);
        alert('Impossible de remettre le produit en stock. Réessayez.');
      },
    });
  }

  private setUpdating(productId: number, updating: boolean) {
    this.productsBeingUpdated.update(current => {
      const updated = new Set(current);
      if (updating) {
        updated.add(productId);
      } else {
        updated.delete(productId);
      }
      return updated;
    });
  }
}
