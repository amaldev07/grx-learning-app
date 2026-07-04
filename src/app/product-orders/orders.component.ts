import { Component, inject } from '@angular/core';
import { OrdersFacadeService } from './orders.facade';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponent {
  private ordersFacade = inject(OrdersFacadeService);

  orders$ = this.ordersFacade.orders$;
  loading$ = this.ordersFacade.loading$;
  error$ = this.ordersFacade.error$;
  
  totalOrders$ = this.ordersFacade.totalOrders$;
  firstTenOrders$ = this.ordersFacade.firstTenOrders$;

  loadOrders() {
    this.ordersFacade.loadOrders();
  }
}
