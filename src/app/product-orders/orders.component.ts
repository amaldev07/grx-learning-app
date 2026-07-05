import { Component, inject } from '@angular/core';
import { OrdersFacadeService } from './orders.facade';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders',
  imports: [AsyncPipe, RouterLink, FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponent {
  private ordersFacade = inject(OrdersFacadeService);
  title: string = '';
  body: string = '';

  orders$ = this.ordersFacade.orders$;
  loading$ = this.ordersFacade.loading$;
  error$ = this.ordersFacade.error$;

  totalOrders$ = this.ordersFacade.totalOrders$;
  firstTenOrders$ = this.ordersFacade.firstTenOrders$;

  createOrderLoading$ = this.ordersFacade.createOrderIsLoading$;
  createOrderError$ = this.ordersFacade.createOrderError$;

  loadOrders() {
    this.ordersFacade.loadOrders();
  }
  createOrder() {
    this.ordersFacade.createOrder(this.title, this.body);
    this.title = '';
    this.body = '';
  }
}
