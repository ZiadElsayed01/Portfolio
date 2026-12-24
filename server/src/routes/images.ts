import express, { Router } from "express";
import mongoose from "mongoose";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { ImageModel } from "../models/Image.js";

const router = Router();

/** Vercel refuses request bodies over 4.5 MB, and the dashboard shrinks pictures first. */
export const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

/**
 * The type is read from the file itself, never from the request header, so
 * nothing but a picture can be stored and served back. SVG can carry scripts
 * and is left out on purpose.
 */
function imageType(data: Buffer): string | null {
  const text = (start: number, end: number) => data.subarray(start, end).toString("latin1");
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
  if (text(0, 8) === "\x89PNG\r\n\x1a\n") return "image/png";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  if (text(0, 6) === "GIF87a" || text(0, 6) === "GIF89a") return "image/gif";
  if (text(4, 8) === "ftyp" && text(8, 12) === "avif") return "image/avif";
  return null;
}

router.post(
  "/",
  requireAuth,
  express.raw({ type: "image/*", limit: MAX_IMAGE_BYTES }),
  asyncHandler(async (req, res) => {
    const data = Buffer.isBuffer(req.body) ? req.body : null;
    const contentType = data ? imageType(data) : null;
    if (!data || !contentType) {
      res.status(400).json({ error: "Upload a JPG, PNG, WebP, GIF or AVIF picture" });
      return;
    }
    const image = await ImageModel.create({ data, contentType, size: data.length });
    res.status(201).json({ url: `/api/images/${image._id.toString()}` });
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const image = mongoose.isValidObjectId(req.params.id)
      ? await ImageModel.findById(req.params.id).exec()
      : null;
    if (!image) {
      res.status(404).json({ error: "Image not found" });
      return;
    }
    // A stored picture never changes, so browsers and Vercel's CDN can keep it.
    res.set({
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "Content-Type": image.contentType,
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "cross-origin",
    });
    res.send(Buffer.from(image.data));
  }),
);

export default router;
