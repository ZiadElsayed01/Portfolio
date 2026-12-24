import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { AdminModel, type AdminDocument } from "../models/Admin.js";
import { JWT_SECRET } from "../config/env.js";
import { requireAuth, requireJwtSecret } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/error.js";
import { loginLimiter } from "../middleware/rateLimit.js";

const router = Router();

const loginSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});

router.post(
  "/login",
  requireJwtSecret,
  loginLimiter,
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const email = parsed.data.email.toLowerCase().trim();
    const admin = (await AdminModel.findOne({ email }).exec()) as AdminDocument | null;
    if (!admin) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const valid = await admin.comparePassword(parsed.data.password);
    if (!valid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = jwt.sign({ email: admin.email, sub: admin._id.toString() }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user: { email: admin.email } });
  }),
);

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: { email: req.user?.email ?? "" } });
});

export default router;
