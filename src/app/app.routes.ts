import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { Products } from './products/products';
import { Books } from './books/books';
import { OrdersComponent } from './product-orders/orders.component';
import { SelectedOrderComponent } from './product-orders/selected-order/selected-order.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full',
  },
  {
    path: 'users',
    component: UsersComponent,
  },
  {
    path: 'products',
    component: Products
  },
  {
    path: 'books',
    component: Books
  },
  {
    path: 'products/orders',
    component: OrdersComponent
  },
  {
    path: 'products/orders/:id',
    component: SelectedOrderComponent
  }
];
