import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { SkillGroupModel } from "../models/SkillGroup.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { invalid } from "../lib/validation.js";

const router = Router();

const localizedSchema = z.object({
  en: z.string().default(""),
  ar: z.string().default(""),
});

const skillBodySchema = z.object({
  id: z.string().trim().min(1),
  title: localizedSchema.optional(),
  items: z.array(z.string()).optional(),
  order: z.number().optional(),
});

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const groups = await SkillGroupModel.find().sort({ order: 1 }).exec();
    res.json(groups);
  }),
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = skillBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("skill group", parsed.error) });
      return;
    }
    const created = await SkillGroupModel.create(parsed.data);
    res.status(201).json(created);
  }),
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Skill group not found" });
      return;
    }
    const parsed = skillBodySchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("skill group", parsed.error) });
      return;
    }
    const updated = await SkillGroupModel.findByIdAndUpdate(req.params.id, parsed.data, {
      returnDocument: "after",
    }).exec();
    if (!updated) {
      res.status(404).json({ error: "Skill group not found" });
      return;
    }
    res.json(updated);
  }),
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Skill group not found" });
      return;
    }
    const deleted = await SkillGroupModel.findByIdAndDelete(req.params.id).exec();
    if (!deleted) {
      res.status(404).json({ error: "Skill group not found" });
      return;
    }
    res.json({ success: true });
  }),
);

export default router;
