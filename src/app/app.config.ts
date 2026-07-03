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

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    provideHttpClient(),

    provideStore({
      [usersFeatureKey]: usersReducer,
      [productsFeatureKey]: productsReducer,
    }),

    provideEffects([
      UsersEffects,
      ProductsEffects
    ]),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    }),
  ],
};