import { Author } from "../models/Authors.model";
import { AuthorsStore } from "../db/Authors.store";

const CURRENT_YEAR = new Date().getFullYear();

export type CreateAuthorDTO = Omit<Author, "id">;
export type UpdateAuthorDTO = Partial<CreateAuthorDTO>;

export type ServiceResult<T> =
  | { success: true; data: T; status: number }
  | { success: false; message: string; status: number };

export const AuthorsService = {
  getAllAuthors(): ServiceResult<Author[]> {
    return { success: true, data: AuthorsStore.findAll(), status: 200 };
  },

  getAuthorById(id: number): ServiceResult<Author> {
    const author = AuthorsStore.findById(id);
    if (!author) {
      return {
        success: false,
        message: `Author with id ${id} not found`,
        status: 404,
      };
    }
    return { success: true, data: author, status: 200 };
  },

  createAuthor(dto: CreateAuthorDTO): ServiceResult<Author> {
    const { name, country, birthYear } = dto;

    if (!name || typeof name !== "string" || name.trim() === "") {
      return {
        success: false,
        message: "name is required and must be a non-empty string",
        status: 400,
      };
    }
    if (!country || typeof country !== "string" || country.trim() === "") {
      return {
        success: false,
        message: "country is required and must be a non-empty string",
        status: 400,
      };
    }
    if (birthYear === undefined || birthYear === null) {
      return { success: false, message: "birthYear is required", status: 400 };
    }
    if (!Number.isInteger(birthYear) || birthYear >= CURRENT_YEAR) {
      return {
        success: false,
        message: `birthYear must be an integer less than the current year (${CURRENT_YEAR})`,
        status: 400,
      };
    }

    const newAuthor = AuthorsStore.create({
      name: name.trim(),
      country: country.trim(),
      birthYear,
    });
    return { success: true, data: newAuthor, status: 201 };
  },

  updateAuthor(id: number, dto: UpdateAuthorDTO): ServiceResult<Author> {
    const existing = AuthorsStore.findById(id);
    if (!existing) {
      return {
        success: false,
        message: `Author with id ${id} not found`,
        status: 404,
      };
    }

    if (
      dto.name !== undefined &&
      (typeof dto.name !== "string" || dto.name.trim() === "")
    ) {
      return {
        success: false,
        message: "name must be a non-empty string",
        status: 400,
      };
    }
    if (
      dto.country !== undefined &&
      (typeof dto.country !== "string" || dto.country.trim() === "")
    ) {
      return {
        success: false,
        message: "country must be a non-empty string",
        status: 400,
      };
    }
    if (dto.birthYear !== undefined) {
      if (!Number.isInteger(dto.birthYear) || dto.birthYear >= CURRENT_YEAR) {
        return {
          success: false,
          message: `birthYear must be an integer less than the current year (${CURRENT_YEAR})`,
          status: 400,
        };
      }
    }

    const updated = AuthorsStore.update(id, {
      ...(dto.name !== undefined ? { name: dto.name.trim() } : {}),
      ...(dto.country !== undefined ? { country: dto.country.trim() } : {}),
      ...(dto.birthYear !== undefined ? { birthYear: dto.birthYear } : {}),
    });

    return { success: true, data: updated!, status: 200 };
  },

  deleteAuthor(id: number): ServiceResult<null> {
    const existing = AuthorsStore.findById(id);
    if (!existing) {
      return {
        success: false,
        message: `Author with id ${id} not found`,
        status: 404,
      };
    }
    AuthorsStore.delete(id);
    return { success: true, data: null, status: 204 };
  },
};
