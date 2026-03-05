import { Book } from "../models/Book";
import { BooksStore } from "../db/Books.store";
import { AuthorsStore } from "../db/Authors.store";

export type CreateBookDTO = {
  title: string;
  authorId: number; // client cung cấp authorId; service resolve thành Author object
  year: number;
  genre: string;
};

export type UpdateBookDTO = Partial<CreateBookDTO>;

export type ServiceResult<T> =
  | { success: true; data: T; status: number }
  | { success: false; message: string; status: number };

const CURRENT_YEAR = new Date().getFullYear();

export const BooksService = {
  // GetAllBook – trả về object author thay cho string
  getAllBooks(): ServiceResult<Book[]> {
    return { success: true, data: BooksStore.findAll(), status: 200 };
  },

  // GetBookById – trả về object author thay cho string
  getBookById(id: number): ServiceResult<Book> {
    const book = BooksStore.findById(id);
    if (!book) {
      return {
        success: false,
        message: `Book with id ${id} not found`,
        status: 404,
      };
    }
    return { success: true, data: book, status: 200 };
  },

  createBook(dto: CreateBookDTO): ServiceResult<Book> {
    const { title, authorId, year, genre } = dto;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return {
        success: false,
        message: "title is required and must be a non-empty string",
        status: 400,
      };
    }
    if (!authorId || !Number.isInteger(authorId) || authorId <= 0) {
      return {
        success: false,
        message: "authorId must be a positive integer",
        status: 400,
      };
    }
    const author = AuthorsStore.findById(authorId);
    if (!author) {
      return {
        success: false,
        message: `Author with id ${authorId} not found`,
        status: 404,
      };
    }
    if (year === undefined || !Number.isInteger(year) || year > CURRENT_YEAR) {
      return {
        success: false,
        message: `year must be an integer <= ${CURRENT_YEAR}`,
        status: 400,
      };
    }
    if (!genre || typeof genre !== "string" || genre.trim() === "") {
      return {
        success: false,
        message: "genre is required and must be a non-empty string",
        status: 400,
      };
    }

    const newBook = BooksStore.create({
      title: title.trim(),
      author,
      year,
      genre: genre.trim(),
    });
    return { success: true, data: newBook, status: 201 };
  },

  updateBook(id: number, dto: UpdateBookDTO): ServiceResult<Book> {
    const existing = BooksStore.findById(id);
    if (!existing) {
      return {
        success: false,
        message: `Book with id ${id} not found`,
        status: 404,
      };
    }

    if (
      dto.title !== undefined &&
      (typeof dto.title !== "string" || dto.title.trim() === "")
    ) {
      return {
        success: false,
        message: "title must be a non-empty string",
        status: 400,
      };
    }
    if (
      dto.year !== undefined &&
      (!Number.isInteger(dto.year) || dto.year > CURRENT_YEAR)
    ) {
      return {
        success: false,
        message: `year must be an integer <= ${CURRENT_YEAR}`,
        status: 400,
      };
    }
    if (
      dto.genre !== undefined &&
      (typeof dto.genre !== "string" || dto.genre.trim() === "")
    ) {
      return {
        success: false,
        message: "genre must be a non-empty string",
        status: 400,
      };
    }

    let resolvedAuthor = existing.author;
    if (dto.authorId !== undefined) {
      if (!Number.isInteger(dto.authorId) || dto.authorId <= 0) {
        return {
          success: false,
          message: "authorId must be a positive integer",
          status: 400,
        };
      }
      const author = AuthorsStore.findById(dto.authorId);
      if (!author) {
        return {
          success: false,
          message: `Author with id ${dto.authorId} not found`,
          status: 404,
        };
      }
      resolvedAuthor = author;
    }

    const updated = BooksStore.update(id, {
      ...(dto.title !== undefined ? { title: dto.title.trim() } : {}),
      author: resolvedAuthor,
      ...(dto.year !== undefined ? { year: dto.year } : {}),
      ...(dto.genre !== undefined ? { genre: dto.genre.trim() } : {}),
    });

    return { success: true, data: updated!, status: 200 };
  },

  deleteBook(id: number): ServiceResult<null> {
    const existing = BooksStore.findById(id);
    if (!existing) {
      return {
        success: false,
        message: `Book with id ${id} not found`,
        status: 404,
      };
    }
    BooksStore.delete(id);
    return { success: true, data: null, status: 204 };
  },
};
