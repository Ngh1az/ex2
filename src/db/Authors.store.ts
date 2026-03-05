import { Author } from "../models/Authors.model";

// In-memory database for authors
let authors: Author[] = [
  { id: 1, name: "Nguyễn Nhật Ánh", country: "Vietnam", birthYear: 1955 },
  { id: 2, name: "Nam Cao", country: "Vietnam", birthYear: 1917 },
  { id: 3, name: "J.K. Rowling", country: "United Kingdom", birthYear: 1965 },
  { id: 4, name: "George Orwell", country: "United Kingdom", birthYear: 1903 },
];

let nextId = 5;

export const AuthorsStore = {
  findAll(): Author[] {
    return authors;
  },

  findById(id: number): Author | undefined {
    return authors.find((a) => a.id === id);
  },

  create(data: Omit<Author, "id">): Author {
    const newAuthor: Author = { id: nextId++, ...data };
    authors.push(newAuthor);
    return newAuthor;
  },

  update(id: number, data: Partial<Omit<Author, "id">>): Author | undefined {
    const index = authors.findIndex((a) => a.id === id);
    if (index === -1) return undefined;
    authors[index] = { ...authors[index], ...data };
    return authors[index];
  },

  delete(id: number): boolean {
    const index = authors.findIndex((a) => a.id === id);
    if (index === -1) return false;
    authors.splice(index, 1);
    return true;
  },
};
