import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.model';
import { ordersFeatureKey } from './orders.reducer';

export const selectOrdersState =
    createFeatureSelector<OrdersState>(ordersFeatureKey);

export const selectOrders = createSelector(
    selectOrdersState,
    (state) => state.orders
);

export const selectOrdersLoading = createSelector(
    selectOrdersState,
    (state) => state.loading
);

export const selectOrdersError = createSelector(
    selectOrdersState,
    (state) => state.error
);

export const selectTotalOrders = createSelector(
    selectOrdersState,
    (state) => state.orders.length
);

export const selectFirstTenOrders = createSelector(
    selectOrdersState,
    (state) => state.orders.slice(0,10)
);
