import { Request, Response, Router } from "express";
import { AuthorsService } from "../services/Authors.service";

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

// GET /api/authors
router.get("/", (_req: Request, res: Response) => {
  const result = AuthorsService.getAllAuthors();
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// GET /api/authors/:id
router.get("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const result = AuthorsService.getAuthorById(id);
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// POST /api/authors
router.post("/", (req: Request, res: Response) => {
  const { name, country, birthYear } = req.body;
  const result = AuthorsService.createAuthor({ name, country, birthYear });
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// PATCH /api/authors/:id
router.patch("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const { name, country, birthYear } = req.body;
  const result = AuthorsService.updateAuthor(id, { name, country, birthYear });
  res
    .status(result.status)
    .json(result.success ? result.data : { message: result.message });
});

// DELETE /api/authors/:id
router.delete("/:id", (req: Request, res: Response) => {
  const id = parseId(req, res);
  if (id === null) return;

  const result = AuthorsService.deleteAuthor(id);
  // 204 No Content – no body
  if (result.success) {
    res.status(204).send();
  } else {
    res.status(result.status).json({ message: result.message });
  }
});

export default router;
