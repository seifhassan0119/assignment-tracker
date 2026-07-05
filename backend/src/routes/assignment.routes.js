import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { query } from "../config/db.js";

const router = Router();
const priorities = new Set(["low", "medium", "high"]);

router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const result = await query(
      `SELECT id, title, description, due_date, priority, is_completed, created_at, updated_at
       FROM assignments
       WHERE user_id = $1
       ORDER BY is_completed ASC, due_date ASC NULLS LAST, created_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description = "", dueDate = null, priority = "medium" } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!priorities.has(priority)) {
      return res.status(400).json({ message: "Priority must be low, medium, or high" });
    }

    const result = await query(
      `INSERT INTO assignments (user_id, title, description, due_date, priority)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, title, description, due_date, priority, is_completed, created_at, updated_at`,
      [req.user.id, title.trim(), description.trim(), dueDate || null, priority]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, isCompleted } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    if (priority && !priorities.has(priority)) {
      return res.status(400).json({ message: "Priority must be low, medium, or high" });
    }

    const result = await query(
      `UPDATE assignments
       SET
         title = CASE WHEN $1::boolean THEN $2 ELSE title END,
         description = CASE WHEN $3::boolean THEN $4 ELSE description END,
         due_date = CASE WHEN $5::boolean THEN $6::date ELSE due_date END,
         priority = CASE WHEN $7::boolean THEN $8 ELSE priority END,
         is_completed = CASE WHEN $9::boolean THEN $10::boolean ELSE is_completed END,
         updated_at = NOW()
       WHERE id = $11 AND user_id = $12
       RETURNING id, title, description, due_date, priority, is_completed, created_at, updated_at`,
      [
        title !== undefined,
        title?.trim() || null,
        description !== undefined,
        description?.trim() || "",
        dueDate !== undefined,
        dueDate || null,
        priority !== undefined,
        priority,
        typeof isCompleted === "boolean",
        typeof isCompleted === "boolean" ? isCompleted : null,
        req.params.id,
        req.user.id
      ]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const result = await query(
      "DELETE FROM assignments WHERE id = $1 AND user_id = $2 RETURNING id",
      [req.params.id, req.user.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
