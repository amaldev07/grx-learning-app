export interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
}

export interface ProductsState {
    products: Product[];
    loading: boolean;
    error: string | null;
}