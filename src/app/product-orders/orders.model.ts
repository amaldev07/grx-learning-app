export interface Order {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;

  selectedOrder: Order | null;
  selectedOrderLoading: boolean;
  selectedOrderError: string | null;

  createOrderLoading: boolean;
  createOrderError: string | null;
}