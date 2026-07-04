import { Component, inject } from '@angular/core';
import { OrdersFacadeService } from './orders.facade';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-orders.component',
  imports: [AsyncPipe],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponent {
  private ordersFacade = inject(OrdersFacadeService);

  orders$ = this.ordersFacade.orders$;
  loading$ = this.ordersFacade.loading$;
  error$ = this.ordersFacade.error$;

  loadOrders() {
    this.ordersFacade.loadOrders();
  }
}
