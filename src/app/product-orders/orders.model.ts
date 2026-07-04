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
}