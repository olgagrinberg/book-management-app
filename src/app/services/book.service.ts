import { Injectable, signal } from '@angular/core';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private booksSignal = signal<Book[]>([
    {
      id: '1',
      title: 'Angular Complete Guide',
      author: 'John Doe',
      isbn: '978-1234567890',
      publishedDate: new Date('2023-01-15'),
      genre: 'Technology',
      description: 'Complete guide to Angular framework'
    },
    {
      id: '2',
      title: 'TypeScript Handbook',
      author: 'Jane Smith',
      isbn: '978-0987654321',
      publishedDate: new Date('2023-03-20'),
      genre: 'Technology',
      description: 'Comprehensive TypeScript reference'
    },
    {
      id: '2',
      title: 'JavaScript Handbook',
      author: 'Jane Smith',
      isbn: '978-0987654322',
      publishedDate: new Date('2023-03-20'),
      genre: 'Technology',
      description: 'Comprehensive JavaScript reference'
    },
    {
      id: '1',
      title: 'Angular Complete Guide v.2',
      author: 'John Doe',
      isbn: '978-1234567890',
      publishedDate: new Date('2023-01-15'),
      genre: 'Technology',
      description: 'Complete guide to Angular framework'
    },
    {
      id: '2',
      title: 'TypeScript Handbook v.2',
      author: 'Jane Smith',
      isbn: '978-0987654321',
      publishedDate: new Date('2023-03-20'),
      genre: 'Technology',
      description: 'Comprehensive TypeScript reference'
    },
    {
      id: '2',
      title: 'JavaScript Handbook v.2',
      author: 'Jane Smith',
      isbn: '978-0987654322',
      publishedDate: new Date('2023-03-20'),
      genre: 'Technology',
      description: 'Comprehensive JavaScript reference'
    }
  ]);

  get books() {
    return this.booksSignal.asReadonly();
  }

  addBook(book: Omit<Book, 'id'>): void {
    const newBook: Book = {
      ...book,
      id: this.generateId()
    };
    this.booksSignal.update(books => [...books, newBook]);
  }

  removeBook(id: string): void {
    this.booksSignal.update(books => books.filter(book => book.id !== id));
  }

  toggleBookSelection(id: string): void {
    this.booksSignal.update(books =>
      books.map(book =>
        book.id === id
          ? { ...book, selected: !book.selected }
          : book
      )
    );
  }

  getSelectedBooks(): Book[] {
    return this.booksSignal().filter(book => book.selected);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
