import { createReducer, on } from '@ngrx/store';
import { ProductsState } from './products.model';
import { ProductsActions } from './products.actions';

export const productsFeatureKey = 'products';

export const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
};

export const productsReducer  = createReducer(
  initialState,

  on(ProductsActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(ProductsActions.loadProductsSuccess, (state, action) => ({
    ...state,
    products: action.products,
    loading: false,
    error: null,
  })),

  on(ProductsActions.loadProductsFailure, (state, action) => ({
    ...state,
    loading: false,
    error: action.error,
  }))
);