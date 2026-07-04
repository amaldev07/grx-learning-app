import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectOrders, selectOrdersError, selectOrdersLoading } from './orders.selectors';
import { OrdersActions } from './orders.actions';


@Injectable({
    providedIn: 'root',
})
export class OrdersFacadeService {
    private store = inject(Store);

    orders$ = this.store.select(selectOrders);
    loading$ = this.store.select(selectOrdersLoading);
    error$ = this.store.select(selectOrdersError);

    loadOrders(): void {
        this.store.dispatch(OrdersActions.loadOrders());
    }
}