import { Author } from "./Authors.model";

export interface Book {
  id: number;
  title: string;
  author: Author; // thay thế kiểu string cũ bằng object Author
  year: number;
  genre: string;
}
