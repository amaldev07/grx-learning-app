import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { BooksActions } from './books.actions';
import { selectBooks, selectBooksError, selectBooksLoading, selectBooksState } from './books.selectors';


@Injectable({
    providedIn: 'root',
})
export class BooksFacadeService {
    private store = inject(Store);

    books$ = this.store.select(selectBooks);
    loading$ = this.store.select(selectBooksLoading);
    error$ = this.store.select(selectBooksError);

    loadBooks(): void {
        this.store.dispatch(BooksActions.loadBooks());
    }
}