import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { OrdersFacadeService } from './orders.facade';

@Component({
  selector: 'app-selected-order',
  templateUrl: './selected-order.component.html',
  styleUrl: './selected-order.component.scss',
})
export class SelectedOrderComponent {
  private route = inject(ActivatedRoute);
  private facade = inject(OrdersFacadeService);
  orderId = Number(this.route.snapshot.paramMap.get('id'));

  selectedOrderDetails$ = this.facade.selectedOrderDetails$;
  selectedOrderIsLoading$ = this.facade.selectedOrderIsLoading$;
  selectedOrderErrror$ = this.facade.selectedOrderErrror$;
  constructor() {
  }

  ngOnInit() {
  }
}
