import { createReducer, on } from "@ngrx/store";
import { BooksState } from "./books.model";
import { BooksActions } from "./books.actions";

export const booksFeatureKey = 'books';

export const initialState: BooksState = {
    books: [],
    loading: false,
    error: null,
};

export const booksReducer = createReducer(
    initialState,

    on(BooksActions.loadBooks, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),

    on(BooksActions.loadBooksSuccess, (state, action) => ({
        ...state,
        books: action.books,
        loading: false,
        error: null,
    })),

    on(BooksActions.loadBooksFailure, (state, action) => ({
        ...state,
        loading: false,
        error: action.error,
    }))
);