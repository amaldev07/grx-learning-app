import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductsState } from './products.model';
import { productsFeatureKey } from './products.reducer';

export const selectProductsState =
    createFeatureSelector<ProductsState>(productsFeatureKey);

export const selectProducts = createSelector(
    selectProductsState,
    (state) => state.products
);

export const selectProductsLoading = createSelector(
    selectProductsState,
    (state) => state.loading
);

export const selectProductsError = createSelector(
    selectProductsState,
    (state) => state.error
);