import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { ExperienceModel } from "../models/Experience.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const localizedSchema = z.object({
  en: z.string().default(""),
  ar: z.string().default(""),
});

const experienceBodySchema = z.object({
  id: z.string().min(1),
  role: localizedSchema.optional(),
  company: z.string().optional(),
  type: localizedSchema.optional(),
  period: localizedSchema.optional(),
  bullets: z.array(localizedSchema).optional(),
  order: z.number().optional(),
});

router.get("/", async (_req, res) => {
  const items = await ExperienceModel.find().sort({ order: 1 }).exec();
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const parsed = experienceBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid experience data" });
    return;
  }
  const created = await ExperienceModel.create(parsed.data);
  res.status(201).json(created);
});

router.put("/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404).json({ error: "Experience not found" });
    return;
  }
  const parsed = experienceBodySchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid experience data" });
    return;
  }
  const updated = await ExperienceModel.findByIdAndUpdate(req.params.id, parsed.data, {
    new: true,
  }).exec();
  if (!updated) {
    res.status(404).json({ error: "Experience not found" });
    return;
  }
  res.json(updated);
});

router.delete("/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404).json({ error: "Experience not found" });
    return;
  }
  const deleted = await ExperienceModel.findByIdAndDelete(req.params.id).exec();
  if (!deleted) {
    res.status(404).json({ error: "Experience not found" });
    return;
  }
  res.json({ success: true });
});

export default router;
