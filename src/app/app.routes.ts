import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { Products } from './products/products';
import { Books } from './books/books';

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
  }
];
