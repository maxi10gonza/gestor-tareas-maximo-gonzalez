import { Router } from "express";
import { z } from "zod";
import { Task } from "../models/Task.js";

const router = Router();

const taskSchema = z.object({
  titulo: z.string().min(1, "El título es obligatorio"),
  descripcion: z.string().optional().default(""),
  estado: z.enum(["pendiente", "completada"]).optional().default("pendiente")
});

// GET /api/tasks
router.get("/", async (_req, res) => {
  const items = await Task.find().sort({ createdAt: -1 });
  res.status(200).json(items);
});

// POST /api/tasks
router.post("/", async (req, res) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  const created = await Task.create(parsed.data);
  res.status(201).json(created);
});

// PUT /api/tasks/:id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const parsed = taskSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  const updated = await Task.findByIdAndUpdate(id, parsed.data, { new: true });
  if (!updated) return res.status(404).json({ error: "No encontrada" });
  res.status(200).json(updated);
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const deleted = await Task.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: "No encontrada" });
  res.status(204).send();
});

export default router;
