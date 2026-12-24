import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { pruneUnusedImages } from "../lib/images.js";
import { ProjectModel } from "../models/Project.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { invalid } from "../lib/validation.js";

const router = Router();

const localizedSchema = z.object({
  en: z.string().default(""),
  ar: z.string().default(""),
});

/** Empty, or a full web address: these become links on the public site. */
const linkSchema = z.union([z.literal(""), z.url({ protocol: /^https?$/ })]);

const projectBodySchema = z.object({
  // The slug is part of the page address, so it cannot hold spaces or separators.
  slug: z.string().trim().regex(/^[^\s/?#]+$/),
  title: z.string().trim().min(1),
  year: z.string().optional(),
  description: localizedSchema.optional(),
  longDescription: localizedSchema.optional(),
  technologies: z.array(z.string()).optional(),
  banner: z.string().optional(),
  dashboardImages: z.array(z.string()).optional(),
  websiteImages: z.array(z.string()).optional(),
  demo: linkSchema.optional(),
  dashboard: linkSchema.optional(),
  github: linkSchema.optional(),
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
      res.status(400).json({ error: invalid("project", parsed.error) });
      return;
    }
    const created = await ProjectModel.create(parsed.data);
    await pruneUnusedImages();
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
      res.status(400).json({ error: invalid("project", parsed.error) });
      return;
    }
    const updated = await ProjectModel.findByIdAndUpdate(req.params.id, parsed.data, {
      returnDocument: "after",
    }).exec();
    if (!updated) {
      res.status(404).json({ error: "Project not found" });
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
      res.status(404).json({ error: "Project not found" });
      return;
    }
    const deleted = await ProjectModel.findByIdAndDelete(req.params.id).exec();
    if (!deleted) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    await pruneUnusedImages();
    res.json({ success: true });
  }),
);

export default router;
