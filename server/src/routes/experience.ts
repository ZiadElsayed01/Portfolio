import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { pruneUnusedImages } from "../lib/images.js";
import { ExperienceModel } from "../models/Experience.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { invalid } from "../lib/validation.js";

const router = Router();

const localizedSchema = z.object({
  en: z.string().default(""),
  ar: z.string().default(""),
});

const experienceBodySchema = z.object({
  id: z.string().trim().min(1),
  role: localizedSchema.optional(),
  company: z.string().optional(),
  logo: z.string().optional(),
  type: localizedSchema.optional(),
  period: localizedSchema.optional(),
  bullets: z.array(localizedSchema).optional(),
  featured: z.boolean().optional(),
  order: z.number().optional(),
});

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const items = await ExperienceModel.find().sort({ order: 1, createdAt: 1 }).exec();
    res.json(items);
  }),
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = experienceBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("experience", parsed.error) });
      return;
    }
    const created = await ExperienceModel.create(parsed.data);
    await pruneUnusedImages();
    res.status(201).json(created);
  }),
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Experience not found" });
      return;
    }
    const parsed = experienceBodySchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("experience", parsed.error) });
      return;
    }
    const updated = await ExperienceModel.findByIdAndUpdate(req.params.id, parsed.data, {
      returnDocument: "after",
    }).exec();
    if (!updated) {
      res.status(404).json({ error: "Experience not found" });
      return;
    }
    await pruneUnusedImages();
    res.json(updated);
  }),
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Experience not found" });
      return;
    }
    const deleted = await ExperienceModel.findByIdAndDelete(req.params.id).exec();
    if (!deleted) {
      res.status(404).json({ error: "Experience not found" });
      return;
    }
    await pruneUnusedImages();
    res.json({ success: true });
  }),
);

export default router;
