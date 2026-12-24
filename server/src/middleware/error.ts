import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import mongoose from "mongoose";

/** Express 4 ignores a rejected promise, so pass it on to errorHandler. */
export function asyncHandler<P = ParamsDictionary>(
  handler: (req: Request<P>, res: Response) => Promise<void>,
): RequestHandler<P> {
  return (req, res, next) => {
    handler(req, res).catch(next);
  };
}

export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction): void {
  if (res.headersSent) {
    next(err);
    return;
  }

  const { code, keyValue, status, type } = (err ?? {}) as {
    code?: number;
    keyValue?: Record<string, unknown>;
    status?: number;
    type?: string;
  };

  if (code === 11000) {
    const field = Object.keys(keyValue ?? {})[0] ?? "value";
    res.status(409).json({ error: `That ${field} is already in use` });
    return;
  }
  if (err instanceof mongoose.Error.ValidationError || err instanceof mongoose.Error.CastError) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }
  // express.json() marks a bad request body with a type and a 4xx status.
  if (type && status && status >= 400 && status < 500) {
    res.status(status).json({ error: "Invalid request body" });
    return;
  }

  // Details go to the log only: they can name hosts, fields or queries.
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}
