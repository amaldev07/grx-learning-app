import { Component, inject } from '@angular/core';
import { ProductsFacadeService } from './products.facade';
import { AsyncPipe } from '@angular/common';
import { OrdersComponent } from '../product-orders/orders.component';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [
    AsyncPipe,
    RouterLink, RouterLinkActive
  ],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  private productsFacade = inject(ProductsFacadeService);

  products$ = this.productsFacade.products$;
  loading$ = this.productsFacade.loading$;
  error$ = this.productsFacade.error$;

  loadProducts(): void {
    this.productsFacade.loadProducts();
  }
}
