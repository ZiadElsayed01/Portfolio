import { Router } from "express";
import { z } from "zod";
import { pruneUnusedImages } from "../lib/images.js";
import { invalid } from "../lib/validation.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { SettingsModel } from "../models/Settings.js";

const router = Router();
const KEY = "site";

const localized = (max: number) =>
  z.object({ en: z.string().trim().max(max), ar: z.string().trim().max(max) });
const line = localized(200);
const paragraph = localized(2000);
/** Empty hides the link on the site; anything else must be a web address. */
const link = z.union([z.literal(""), z.url({ protocol: /^https?$/ }).max(300)]);
/** An uploaded picture or a web address. Empty keeps the picture built into the site. */
const picture = z.string().trim().max(500);

const settingsSchema = z.object({
  greeting: line,
  name: line.refine((value) => value.en || value.ar),
  role: line,
  tagline: paragraph,
  stack: z.string().trim().max(40),
  years: z.string().trim().max(20),
  heroImage: picture,
  aboutImage: picture,
  aboutSubtitle: line,
  bio1: paragraph,
  bio2: paragraph,
  degree: line,
  school: line,
  studyPeriod: line,
  gpa: line,
  location: line,
  email: z.string().trim().pipe(z.email().max(254)),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[\d\s()-]*$/),
  github: link,
  linkedin: link,
});

/** Answers {} until the first save; the site then shows its built-in texts. */
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const settings = await SettingsModel.findOne({ key: KEY }).lean().exec();
    res.json(settings?.data ?? {});
  }),
);

router.put(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = settingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: invalid("site content", parsed.error) });
      return;
    }
    await SettingsModel.updateOne({ key: KEY }, { data: parsed.data }, { upsert: true }).exec();
    await pruneUnusedImages();
    res.json(parsed.data);
  }),
);

export default router;
