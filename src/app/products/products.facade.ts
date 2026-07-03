import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import {
    selectProducts,
    selectProductsLoading,
    selectProductsError,
} from './products.selectors';
import { ProductsActions } from './products.actions';

@Injectable({
    providedIn: 'root',
})
export class ProductsFacadeService {
    private store = inject(Store);

    products$ = this.store.select(selectProducts);
    loading$ = this.store.select(selectProductsLoading);
    error$ = this.store.select(selectProductsError);

    loadProducts(): void {
        this.store.dispatch(ProductsActions.loadProducts());
    }
}