import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { ProjectModel } from "../models/Project.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";

const router = Router();

const localizedSchema = z.object({
  en: z.string().default(""),
  ar: z.string().default(""),
});

const projectBodySchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  year: z.string().optional(),
  description: localizedSchema.optional(),
  longDescription: localizedSchema.optional(),
  technologies: z.array(z.string()).optional(),
  banner: z.string().optional(),
  dashboardImages: z.array(z.string()).optional(),
  websiteImages: z.array(z.string()).optional(),
  demo: z.string().optional(),
  dashboard: z.string().optional(),
  github: z.string().optional(),
  featured: z.boolean().optional(),
  testingCredentials: localizedSchema.optional(),
  order: z.number().optional(),
});

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const projects = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).exec();
    res.json(projects);
  }),
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const project = await ProjectModel.findOne({ slug: req.params.slug }).exec();
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json(project);
  }),
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = projectBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid project data" });
      return;
    }
    const created = await ProjectModel.create(parsed.data);
    res.status(201).json(created);
  }),
);

router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    const parsed = projectBodySchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid project data" });
      return;
    }
    const updated = await ProjectModel.findByIdAndUpdate(req.params.id, parsed.data, {
      returnDocument: "after",
    }).exec();
    if (!updated) {
      res.status(404).json({ error: "Project not found" });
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
      res.status(404).json({ error: "Project not found" });
      return;
    }
    const deleted = await ProjectModel.findByIdAndDelete(req.params.id).exec();
    if (!deleted) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json({ success: true });
  }),
);

export default router;
