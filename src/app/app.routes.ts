import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component')
      .then(m => m.LoginComponent)
  },
  {
    path: 'books',
    loadComponent: () => import('./components/book-list/book-list.component')
      .then(m => m.BookListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'add-book',
    loadComponent: () => import('./components/add-book/add-book.component')
      .then(m => m.AddBookComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/books' }
];
