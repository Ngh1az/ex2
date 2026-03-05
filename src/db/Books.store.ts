import { Author } from "../models/Authors.model";
import { Book } from "../models/Book";
import { AuthorsStore } from "./Authors.store";

// In-memory database for books – author field is now an Author object
const books: Book[] = [
  {
    id: 1,
    title: "Cho tôi xin một vé đi tuổi thơ",
    author: AuthorsStore.findById(1)!,
    year: 2008,
    genre: "Fiction",
  },
  {
    id: 2,
    title: "Chí Phèo",
    author: AuthorsStore.findById(2)!,
    year: 1941,
    genre: "Classic",
  },
  {
    id: 3,
    title: "Harry Potter and the Philosopher's Stone",
    author: AuthorsStore.findById(3)!,
    year: 1997,
    genre: "Fantasy",
  },
  {
    id: 4,
    title: "1984",
    author: AuthorsStore.findById(4)!,
    year: 1949,
    genre: "Dystopian",
  },
];

let nextId = 5;

export const BooksStore = {
  findAll(): Book[] {
    return books;
  },

  findById(id: number): Book | undefined {
    return books.find((b) => b.id === id);
  },

  create(data: Omit<Book, "id">): Book {
    const newBook: Book = { id: nextId++, ...data };
    books.push(newBook);
    return newBook;
  },

  update(id: number, data: Partial<Omit<Book, "id">>): Book | undefined {
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return undefined;
    books[index] = { ...books[index], ...data };
    return books[index];
  },

  delete(id: number): boolean {
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return false;
    books.splice(index, 1);
    return true;
  },
};
