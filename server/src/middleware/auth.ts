import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

export interface AuthUser {
  email: string;
  id?: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

/** Admin access stays off until a real JWT_SECRET is configured. */
export function requireJwtSecret(_req: Request, res: Response, next: NextFunction): void {
  if (!JWT_SECRET) {
    console.error("JWT_SECRET is unset or a public example value; admin access is disabled.");
    res.status(503).json({ error: "Admin login is not configured" });
    return;
  }
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  requireJwtSecret(req, res, () => verifyToken(req, res, next));
}

function verifyToken(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization ?? "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload & {
      email?: string;
    };
    req.user = { email: payload.email ?? "", id: payload.sub };
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
