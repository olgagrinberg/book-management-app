import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-md-8 mx-auto">
          <div class="card">
            <div class="card-header">
              <h3>Add New Book</h3>
            </div>
            <div class="card-body">
              <form (ngSubmit)="onSubmit()" #bookForm="ngForm">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="title" class="form-label">Title *</label>
                    <input
                      type="text"
                      class="form-control"
                      id="title"
                      name="title"
                      [(ngModel)]="book.title"
                      required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label for="author" class="form-label">Author *</label>
                    <input
                      type="text"
                      class="form-control"
                      id="author"
                      name="author"
                      [(ngModel)]="book.author"
                      required>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="isbn" class="form-label">ISBN *</label>
                    <input
                      type="text"
                      class="form-control"
                      id="isbn"
                      name="isbn"
                      [(ngModel)]="book.isbn"
                      required
                      pattern="[0-9\\-]{10,17}">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label for="genre" class="form-label">Genre *</label>
                    <select
                      class="form-select"
                      id="genre"
                      name="genre"
                      [(ngModel)]="book.genre"
                      required>
                      <option value="">Select Genre</option>
                      @for (genre of genres; track genre) {
                        <option [value]="genre">{{ genre }}</option>
                      }
                    </select>
                  </div>
                </div>

                <div class="mb-3">
                  <label for="publishedDate" class="form-label">Published Date *</label>
                  <input
                    type="date"
                    class="form-control"
                    id="publishedDate"
                    name="publishedDate"
                    [(ngModel)]="publishedDateString"
                    required>
                </div>

                <div class="mb-3">
                  <label for="description" class="form-label">Description</label>
                  <textarea
                    class="form-control"
                    id="description"
                    name="description"
                    rows="3"
                    [(ngModel)]="book.description"
                    placeholder="Optional book description..."></textarea>
                </div>

                <div class="d-flex gap-2">
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [disabled]="!bookForm.form.valid">
                    Add Book
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    (click)="goBack()">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AddBookComponent {
  book: Omit<Book, 'id'> = {
    title: '',
    author: '',
    isbn: '',
    publishedDate: new Date(),
    genre: '',
    description: ''
  };

  publishedDateString = '';

  genres = [
    'Technology',
    'Fiction',
    'Non-Fiction',
    'Science',
    'History',
    'Biography',
    'Fantasy',
    'Mystery',
    'Romance',
    'Thriller'
  ];

  constructor(
    private bookService: BookService,
    private router: Router
  ) {}

  onSubmit(): void {
    // Convert date string to Date object
    this.book.publishedDate = new Date(this.publishedDateString);

    this.bookService.addBook(this.book);
    this.router.navigate(['/books']);
  }

  goBack(): void {
    this.router.navigate(['/books']);
  }
}
