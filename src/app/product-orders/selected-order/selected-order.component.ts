import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { OrdersFacadeService } from '../orders.facade';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-selected-order',
  imports: [AsyncPipe],
  templateUrl: './selected-order.component.html',
  styleUrl: './selected-order.component.scss',
})
export class SelectedOrderComponent {
  private route = inject(ActivatedRoute);
  private ordersFacade = inject(OrdersFacadeService);
  orderId = Number(this.route.snapshot.paramMap.get('id'));

  selectedOrderDetails$ = this.ordersFacade.selectedOrderDetails$;
  selectedOrderIsLoading$ = this.ordersFacade.selectedOrderIsLoading$;
  selectedOrderErrror$ = this.ordersFacade.selectedOrderErrror$;
  constructor() {
  }

  ngOnInit() {
    this.ordersFacade.getSelectedOrder(this.orderId);
  }
}
