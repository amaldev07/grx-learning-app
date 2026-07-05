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


export const selectSlectedOrder = createSelector(
    selectOrdersState,
    (state) => state.selectedOrder
);

export const selectSlectedOrderLoading = createSelector(
    selectOrdersState,
    (state) => state.selectedOrderLoading
);

export const selectSlectedOrderError = createSelector(
    selectOrdersState,
    (state) => state.selectedOrderError
);
