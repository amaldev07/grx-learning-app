import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectOrders, selectOrdersError, selectOrdersLoading, selectFirstTenOrders, selectTotalOrders } from './orders.selectors';
import { OrdersActions } from './orders.actions';


@Injectable({
    providedIn: 'root',
})
export class OrdersFacadeService {
    private store = inject(Store);

    orders$ = this.store.select(selectOrders);
    loading$ = this.store.select(selectOrdersLoading);
    error$ = this.store.select(selectOrdersError);
    totalOrders$ = this.store.select(selectTotalOrders);
    firstTenOrders$ = this.store.select(selectFirstTenOrders);

    loadOrders(): void {
        this.store.dispatch(OrdersActions.loadOrders());
    }
}