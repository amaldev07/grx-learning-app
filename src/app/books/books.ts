import { Component, inject } from '@angular/core';
import { BooksFacadeService } from './book.facade';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-books',
  imports: [AsyncPipe],
  templateUrl: './books.html',
  styleUrl: './books.scss',
})
export class Books {
  private booksFacade = inject(BooksFacadeService);

  books$ = this.booksFacade.books$;
  loading$ = this.booksFacade.loading$;
  error$ = this.booksFacade.error$;

  loadBooks(): void {
    this.booksFacade.loadBooks();
  }
}
