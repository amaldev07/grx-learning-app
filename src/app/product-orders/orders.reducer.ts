import { createReducer, on } from '@ngrx/store';
import { OrdersState } from './orders.model';
import { OrdersActions } from './orders.actions';

export const ordersFeatureKey = 'orders';

export const initialState: OrdersState = {
    orders: [],
    loading: false,
    error: null,
    selectedOrder: null,
    selectedOrderLoading: false,
    selectedOrderError: null,
    createOrderLoading: false,
    createOrderError: null,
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
    })),
    /* --------------------- */
    on(OrdersActions.loadSelectedOrder, (state) => ({
        ...state,
        selectedOrder: null,
        selectedOrderLoading: true,
        selectedOrderError: null,
    })),

    on(OrdersActions.loadSelectedOrderSuccess, (state, action) => ({
        ...state,
        selectedOrder: action.order,
        selectedOrderLoading: false,
        selectedOrderError: null,
    })),

    on(OrdersActions.loadSelectedOrderFailure, (state, action) => ({
        ...state,
        selectedOrderLoading: false,
        selectedOrderError: action.error,
    })),
    /* --------------------- */
    on(OrdersActions.createOrder, (state) => ({
        ...state,
        createOrderLoading: true,
        createOrderError: null
    })),
    on(OrdersActions.createOrderSuccess, (state, action) => ({
        ...state,
        orders: [action.order, ...state.orders],
        createOrderLoading: false,
        createOrderError: null
    })),
    on(OrdersActions.createOrderFailure, (state, action) => ({
        ...state,
        createOrderLoading: false,
        createOrderError: action.error,
    })),
);