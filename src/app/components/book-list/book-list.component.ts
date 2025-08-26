import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Book Library</h2>
        <div>
          <span class="badge bg-info me-2">{{ books.length }} books</span>
          @if (selectedCount() > 0) {
            <span class="badge bg-success">{{ selectedCount() }} selected</span>
          }
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="row mb-4">
        <div class="col-md-6">
          <input
            type="text"
            class="form-control"
            placeholder="Search books..."
            [(ngModel)]="searchTerm">
        </div>
        <div class="col-md-4">
          <select class="form-select" [(ngModel)]="selectedGenre">
            <option value="">All Genres</option>
            @for (genre of genres(); track genre) {
              <option [value]="genre">{{ genre }}</option>
            }
          </select>
        </div>
        <div class="col-md-2">
          @if (selectedCount() > 0) {
            <button class="btn btn-danger w-100" (click)="removeSelected()">
              Remove Selected
            </button>
          }
        </div>
      </div>

      <!-- Books Grid -->
      <div class="row">
        @for (book of filteredBooks(); track book.id) {
          <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100" [class.border-success]="book.selected">
              <div class="card-header d-flex justify-content-between align-items-center">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    [checked]="book.selected || false"
                    (change)="toggleSelection(book.id)">
                  <label class="form-check-label fw-bold">
                    {{ book.title }}
                  </label>
                </div>
                <button
                  class="btn btn-outline-danger btn-sm"
                  (click)="removeBook(book.id)"
                  title="Remove Book">
                  ✕
                </button>
              </div>
              <div class="card-body">
                <p class="card-text"><strong>Author:</strong> {{ book.author }}</p>
                <p class="card-text"><strong>ISBN:</strong> {{ book.isbn }}</p>
                <p class="card-text"><strong>Genre:</strong>
                  <span class="badge bg-secondary">{{ book.genre }}</span>
                </p>
                <p class="card-text"><strong>Published:</strong>
                  {{ book.publishedDate | date:'mediumDate' }}
                </p>
                @if (book.description) {
                  <p class="card-text text-muted">{{ book.description }}</p>
                }
              </div>
            </div>
          </div>
        } @empty {
          <div class="col-12">
            <div class="alert alert-info text-center">
              @if (searchTerm() || selectedGenre()) {
                No books found matching your criteria.
              } @else {
                No books available. Add some books to get started!
              }
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class BookListComponent {
  searchTerm = signal('');
  selectedGenre = signal('');

  constructor(private bookService: BookService) {}

  get books() {
    return this.bookService.books();
  }

  genres = computed(() => {
    const allGenres = this.books.map(book => book.genre);
    return [...new Set(allGenres)].sort();
  });

  filteredBooks = computed(() => {
    let filtered = this.books;

    const search = this.searchTerm().toLowerCase();
    if (search) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search) ||
        book.isbn.includes(search)
      );
    }

    const genre = this.selectedGenre();
    if (genre) {
      filtered = filtered.filter(book => book.genre === genre);
    }

    return filtered;
  });

  selectedCount = computed(() =>
    this.books.filter(book => book.selected).length
  );

  toggleSelection(id: string): void {
    this.bookService.toggleBookSelection(id);
  }

  removeBook(id: string): void {
    if (confirm('Are you sure you want to remove this book?')) {
      this.bookService.removeBook(id);
    }
  }

  removeSelected(): void {
    const selectedBooks = this.bookService.getSelectedBooks();
    if (confirm(`Remove ${selectedBooks.length} selected book(s)?`)) {
      selectedBooks.forEach(book => this.bookService.removeBook(book.id));
    }
  }
}
