import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { BooksService } from './books.service';
import { BooksActions } from './books.actions';

@Injectable()
export class BooksEffects {
    private actions$ = inject(Actions);
    private booksService = inject(BooksService);

    loadUsers$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(BooksActions.loadBooks),

            mergeMap(() =>
                this.booksService.getBooks().pipe(
                    map((books) =>
                        BooksActions.loadBooksSuccess({ books })
                    ),

                    catchError((error) =>
                        of(
                            BooksActions.loadBooksFailure({
                                error: error.message || 'Failed to load books',
                            })
                        )
                    )
                )
            )
        );
    });
}