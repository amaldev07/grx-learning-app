import { Component, DestroyRef, inject } from '@angular/core';
import { OrdersFacadeService } from './orders.facade';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Actions, ofType } from '@ngrx/effects';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { OrdersActions } from './orders.actions';

@Component({
  selector: 'app-orders',
  imports: [AsyncPipe, RouterLink, FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponent {
  private actions$ = inject(Actions);
  private destroyRef = inject(DestroyRef);
  private ordersFacade = inject(OrdersFacadeService);
  title: string = '';
  body: string = '';

  orders$ = this.ordersFacade.orders$;
  loading$ = this.ordersFacade.loading$;
  error$ = this.ordersFacade.error$;

  totalOrders$ = this.ordersFacade.totalOrders$;
  firstTenOrders$ = this.ordersFacade.firstTenOrders$;

  createOrderLoading$ = this.ordersFacade.createOrderLoading$;
  createOrderError$ = this.ordersFacade.createOrderError$;

  constructor() {
    this.actions$
      .pipe(
        ofType(OrdersActions.createOrderSuccess),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.title = '';
        this.body = '';
      });
  }

  loadOrders() {
    this.ordersFacade.loadOrders();
  }
  createOrder() {
    if (!this.title.trim() || !this.body.trim()) {
      return;
    }

    this.ordersFacade.createOrder(this.title, this.body);
  }
}
