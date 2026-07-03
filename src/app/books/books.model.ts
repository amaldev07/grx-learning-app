export interface Book {
    id: number;
    title: string;
    description: string;
    pageCount: number;
    excerpt: string;
    publishDate: string;
}

export interface BooksState {
    books: Book[];
    loading: boolean;
    error: string | null;
}