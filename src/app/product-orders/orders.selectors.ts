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
    selectOrders,
    (orders) => orders.length
);

export const selectFirstTenOrders = createSelector(
    selectOrders,
    (orders) => orders.slice(0, 10)
);


export const selectSelectedOrder = createSelector(
    selectOrdersState,
    (state) => state.selectedOrder
);

export const selectSelectedOrderLoading = createSelector(
    selectOrdersState,
    (state) => state.selectedOrderLoading
);

export const selectSelectedOrderError = createSelector(
    selectOrdersState,
    (state) => state.selectedOrderError
);

export const selectCreateOrderLoading = createSelector(
    selectOrdersState,
    (state) => state.createOrderLoading
);

export const selectCreateOrderError = createSelector(
    selectOrdersState,
    (state) => state.createOrderError
);
