export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publishedDate: Date;
  genre: string;
  description?: string;
  selected?: boolean;
}
