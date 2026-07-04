import { createReducer, on } from '@ngrx/store';
import { OrdersState } from './orders.model';
import { OrdersActions } from './orders.actions';

export const ordersFeatureKey = 'orders';

export const initialState: OrdersState = {
    orders: [],
    loading: false,
    error: null,
};

export const ordersReducer = createReducer(
    initialState,

    on(OrdersActions.loadOrders, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),

    on(OrdersActions.loadOrdersSuccess, (state, action) => ({
        ...state,
        orders: action.orders,
        loading: false,
        error: null,
    })),

    on(OrdersActions.loadOrdersFailure, (state, action) => ({
        ...state,
        loading: false,
        error: action.error,
    }))
);