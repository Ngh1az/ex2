import { Request, Response, Router } from "express";
import { BooksService } from "../services/Books.service";

const router = Router();

/**
 * Helper: parse & validate the :id param.
 * Returns the numeric id or sends 400 and returns null.
 */
function parseId(req: Request, res: Response): number | null {
  const raw = req.params.id;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ message: "id must be a positive integer" });
    return null;
  }
  return id;
}

// GET /api/books  – GetAllBook (returns full author object)
router.get("/", (_req: Request, res: Response) => {
  const result = BooksService.getAllBooks();
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// GET /api/books/:id  – GetBookById (returns full author object)
router.get("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const result = BooksService.getBookById(id);
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// POST /api/books
router.post("/", (req: Request, res: Response) => {
  const { title, authorId, year, genre } = req.body;
  const result = BooksService.createBook({ title, authorId, year, genre });
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// PATCH /api/books/:id
router.patch("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const { title, authorId, year, genre } = req.body;
  const result = BooksService.updateBook(id, { title, authorId, year, genre });
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// DELETE /api/books/:id
router.delete("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const result = BooksService.deleteBook(id);
  if (result.success) {
    res.status(204).send();
  } else {
    res.status(result.status).json({ message: result.message });
  }
});

export default router;
