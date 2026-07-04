import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.model';
import { ordersFeatureKey } from './orders.reducer';

export const selectProductsState =
    createFeatureSelector<OrdersState>(ordersFeatureKey);

export const selectOrders = createSelector(
    selectProductsState,
    (state) => state.orders
);

export const selectOrdersLoading = createSelector(
    selectProductsState,
    (state) => state.loading
);

export const selectOrdersError = createSelector(
    selectProductsState,
    (state) => state.error
);