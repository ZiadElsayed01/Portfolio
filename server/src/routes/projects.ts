import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { pruneUnusedImages } from "../lib/images.js";
import { PROJECT_CATEGORIES, ProjectModel, type ProjectCategory } from "../models/Project.js";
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
  titleAr: z.string().trim().optional(),
  category: z.enum(["", ...PROJECT_CATEGORIES]).optional(),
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
  privateDashboard: z.boolean().optional(),
  testingCredentials: localizedSchema.optional(),
  order: z.number().optional(),
});

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const rawCategory = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const isValidCategory = (value: string): value is ProjectCategory =>
      (PROJECT_CATEGORIES as readonly string[]).includes(value);
    const filter = isValidCategory(rawCategory) ? { category: rawCategory } : {};
    const projects = await ProjectModel.find(filter).sort({ order: 1, createdAt: 1 }).exec();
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

const reorderSchema = z.object({
  ids: z
    .array(z.string().refine((id) => mongoose.isValidObjectId(id), "Invalid project id"))
    .min(1),
});

router.patch(
  "/reorder",
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("reorder", parsed.error) });
      return;
    }

    const uniqueIds = [...new Set(parsed.data.ids)];
    const existing = await ProjectModel.find()
      .sort({ order: 1, createdAt: 1 })
      .select("_id")
      .exec();
    const existingIds = new Set(existing.map((doc) => doc._id.toString()));

    const orderedIds = [
      ...uniqueIds.filter((id) => existingIds.has(id)),
      ...existing
        .map((doc) => doc._id.toString())
        .filter((id) => !uniqueIds.includes(id)),
    ];

    if (orderedIds.length > 0) {
      await ProjectModel.bulkWrite(
        orderedIds.map((id, index) => ({
          updateOne: {
            filter: { _id: new mongoose.Types.ObjectId(id) },
            update: { $set: { order: index } },
          },
        })),
      );
    }

    const projects = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).exec();
    res.json(projects);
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
