import { Component, computed, inject } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart-service';

@Component({
  imports: [
    MatBadgeModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    RouterLink,
  ],
  selector: 'app-header-component',
  styleUrl: './header-component.scss',
  templateUrl: './header-component.html',
})
export class HeaderComponent {
  private readonly cartService = inject(CartService);

  readonly cartItemCount = computed(() =>
    this.cartService.items().reduce((total, item) => total + item.quantity, 0),
  );
}
