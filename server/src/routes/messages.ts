import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { sendContactNotification } from "../lib/mailer.js";
import { MessageModel } from "../models/Message.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { contactLimiter } from "../middleware/rateLimit.js";

const router = Router();

const createMessageSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().pipe(z.email().max(254)),
  message: z.string().trim().min(1).max(5000),
});

const patchMessageSchema = z.object({
  read: z.boolean(),
});

router.post(
  "/",
  contactLimiter,
  asyncHandler(async (req, res) => {
    const parsed = createMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid message data" });
      return;
    }
    const created = await MessageModel.create(parsed.data);
    await sendContactNotification(parsed.data);
    res.status(201).json(created);
  }),
);

router.get(
  "/",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const messages = await MessageModel.find().sort({ createdAt: -1 }).exec();
    res.json(messages);
  }),
);

router.patch(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    const parsed = patchMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid message data" });
      return;
    }
    const updated = await MessageModel.findByIdAndUpdate(req.params.id, parsed.data, {
      returnDocument: "after",
    }).exec();
    if (!updated) {
      res.status(404).json({ error: "Message not found" });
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
      res.status(404).json({ error: "Message not found" });
      return;
    }
    const deleted = await MessageModel.findByIdAndDelete(req.params.id).exec();
    if (!deleted) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    res.json({ success: true });
  }),
);

export default router;
