import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import {
    selectOrders, selectOrdersError, selectOrdersLoading,
    selectFirstTenOrders, selectTotalOrders,
    selectSelectedOrder,
    selectSelectedOrderLoading,
    selectSelectedOrderError,
    selectCreateOrderLoading,
    selectCreateOrderError
} from './orders.selectors';
import { OrdersActions } from './orders.actions';
import { Order } from './orders.model';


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

    selectedOrderDetails$ = this.store.select(selectSelectedOrder);
    selectedOrderIsLoading$ = this.store.select(selectSelectedOrderLoading);
    selectedOrderError$ = this.store.select(selectSelectedOrderError);

    createOrderIsLoading$ = this.store.select(selectCreateOrderLoading);
    createOrderError$ = this.store.select(selectCreateOrderError);

    loadOrders(): void {
        this.store.dispatch(OrdersActions.loadOrders());
    }

    getSelectedOrder(id: number): void {
        this.store.dispatch(OrdersActions.loadSelectedOrder({ id }));
    }

    createOrder(title: string, body: string) {
        let order: Omit<Order, 'id'> = {
            userId: 1,
            title,
            body
        };
        this.store.dispatch(OrdersActions.createOrder({ order }))
    }
}