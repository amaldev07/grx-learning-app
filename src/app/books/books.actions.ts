import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Book } from "./books.model";

export const BooksActions = createActionGroup({
    source: 'Books',
    events: {
        'Load Books': emptyProps(),
        'Load Books Success': props<{ books: Book[] }>(),
        'Load Books Failure': props<{ error: string }>(),
    },
});
