import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Order } from "./orders.model";

export const OrdersActions = createActionGroup({
    source: 'Orders',
    events: {
        'Load Orders': emptyProps(),
        'Load Orders Success': props<{ orders: Order[] }>(),
        'Load Orders Failure': props<{ error: string }>(),

        'Load Selected Order': props<{ id: number }>(),
        'Load Selected Order Success': props<{ order: Order }>(),
        'Load Selected Order Failure': props<{ error: string }>(),

        'Create Order': props<{ order: Omit<Order, 'id'> }>(),
        'Create Order Success': props<{ order: Order }>(),
        'Create Order Failure': props<{ error: string }>(),
    }
});