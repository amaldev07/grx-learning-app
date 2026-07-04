import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { usersFeatureKey, usersReducer } from './users/users.reducer';
import { UsersEffects } from './users/users.effects';
import { productsFeatureKey, productsReducer } from './products/products.reducer';
import { ProductsEffects } from './products/products.effects';
import { booksFeatureKey, booksReducer } from './books/books.reducer';
import { BooksEffects } from './books/book.effects';
import { ordersFeatureKey, ordersReducer } from './product-orders/orders.reducer';
import { OrdersEffects } from './product-orders/orders.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    provideHttpClient(),

    provideStore({
      [usersFeatureKey]: usersReducer,
      [productsFeatureKey]: productsReducer,
      [booksFeatureKey]: booksReducer,
      [ordersFeatureKey]: ordersReducer,
    }),

    provideEffects([
      UsersEffects,
      ProductsEffects,
      BooksEffects,
      OrdersEffects
    ]),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    }),
  ],
};