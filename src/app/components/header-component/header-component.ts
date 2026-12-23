import { Component, computed, inject } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart-service';
import { AuthService } from '../../services/auth/auth-service';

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
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly cartItemCount = computed(() =>
    this.cartService.items().reduce((total, item) => total + item.quantity, 0),
  );
  readonly currentUser = this.authService.currentUser;
  readonly isLoggedIn = this.authService.isAuthenticated;

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
