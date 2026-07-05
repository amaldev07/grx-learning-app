import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { OrdersService } from './orders.service';
import { OrdersActions } from './orders.actions';

@Injectable()
export class OrdersEffects {
    private actions$ = inject(Actions);
    private ordersService = inject(OrdersService);

    loadAllOrders$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(OrdersActions.loadOrders),

            mergeMap(() =>
                this.ordersService.getOrders().pipe(
                    map((orders) =>
                        OrdersActions.loadOrdersSuccess({ orders })
                    ),

                    catchError((error) =>
                        of(
                            OrdersActions.loadOrdersFailure({
                                error: error.message || 'Failed to load orders',
                            })
                        )
                    )
                )
            )
        );
    });

    loadSelectedOrder$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(OrdersActions.loadSelectedOrder),

            switchMap(({ id }) =>
                this.ordersService.getSelectedOrder(id).pipe(
                    map((order) =>
                        OrdersActions.loadSelectedOrderSuccess({ order })
                    ),

                    catchError((error) =>
                        of(
                            OrdersActions.loadSelectedOrderFailure({
                                error: error.message || 'Failed to load selected order',
                            })
                        )
                    )
                )
            )
        );
    });

    createOrder$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(OrdersActions.createOrder),

            switchMap(({ order }) =>
                this.ordersService.createOrder(order).pipe(
                    map((order) =>
                        OrdersActions.createOrderSuccess({ order })
                    ),
                    catchError((error) =>
                        of(
                            OrdersActions.createOrderFailure({
                                error: error.message || 'Failed to create Order',
                            })
                        )
                    )
                )
            )
        );
    });
}