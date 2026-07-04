import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Order } from "./orders.model";

export const OrdersActions = createActionGroup({
    source: 'Orders',
    events: {
        'Load Orders': emptyProps(),
        'Load Orders Success': props<{ orders: Order[] }>(),
        'Load Orders Failure': props<{ error: string }>(),
    }
});