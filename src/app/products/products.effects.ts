import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { ProductsService } from './products.service';
import { ProductsActions } from './products.actions';

@Injectable()
export class ProductsEffects  {
    private actions$ = inject(Actions);
    private productsService = inject(ProductsService);

    loadProducts$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(ProductsActions.loadProducts),

            mergeMap(() =>
                this.productsService.getProducts().pipe(
                    map((products) =>
                        ProductsActions.loadProductsSuccess({ products })
                    ),

                    catchError((error) =>
                        of(
                            ProductsActions.loadProductsFailure({
                                error: error.message || 'Failed to load products',
                            })
                        )
                    )
                )
            )
        );
    });
}