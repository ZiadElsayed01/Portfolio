import type { z } from "zod";

/** Names the rejected fields, so the dashboard can say what to fix. */
export function invalid(what: string, error: z.ZodError): string {
  const fields = [...new Set(error.issues.map((issue) => String(issue.path[0] ?? "")))];
  const named = fields.filter(Boolean).join(", ");
  return named ? `Invalid ${what} data: check ${named}` : `Invalid ${what} data`;
}
