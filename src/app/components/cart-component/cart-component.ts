import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart-service';
import { ProductService } from '../../services/product/product';

@Component({
  imports: [RouterLink],
  selector: 'app-cart-component',
  styleUrl: './cart-component.scss',
  templateUrl: './cart-component.html',
})
export class CartComponent {
  private readonly cartService = inject(CartService);
  private readonly productService = inject(ProductService);
  private readonly productsBeingRestocked = new Set<number>();

  readonly items = this.cartService.items;
  readonly total = computed(() =>
    this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  );

  removeItem(productId: number) {
    if (this.productsBeingRestocked.has(productId)) {
      return;
    }

    const item = this.items().find(cartItem => cartItem.product.id === productId);
    if (!item) {
      return;
    }

    this.productsBeingRestocked.add(productId);
    this.productService.restoreStock(productId, item.quantity).subscribe({
      next: () => {
        this.cartService.removeFromCart(productId);
        this.productsBeingRestocked.delete(productId);
      },
      error: (error: unknown) => {
        this.productsBeingRestocked.delete(productId);
        console.error('Impossible de restaurer le stock du produit.', error);
        alert('Impossible de remettre le produit en stock. Réessayez.');
      },
    });
  }
}
