import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth/auth-service';
import { OrderService } from '../../services/order/order-service';
import { Order } from '../../models/order';

@Component({
  imports: [DatePipe, DecimalPipe],
  selector: 'app-order-history-component',
  styleUrl: './order-history-component.scss',
  templateUrl: './order-history-component.html',
})
export class OrderHistoryComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly orderService = inject(OrderService);

  readonly orders = signal<Order[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit() {
    const user = this.authService.currentUser();
    if (!user) {
      this.isLoading.set(false);
      this.errorMessage.set('Connectez-vous pour consulter vos commandes.');
      return;
    }

    this.orderService.getOrdersForUser(user.id).subscribe({
      next: orders => {
        this.orders.set(
          orders.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          ),
        );
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        console.error('Impossible de charger l’historique des commandes.', error);
        this.errorMessage.set('Impossible de charger vos commandes.');
        this.isLoading.set(false);
      },
    });
  }
}
