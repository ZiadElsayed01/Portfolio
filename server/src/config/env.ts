import dotenv from "dotenv";

dotenv.config();

export const MONGODB_URI = process.env.MONGODB_URI ?? "";
// These are readable in this public repository, so they protect nothing.
const PUBLIC_VALUES = new Set([
  "dev-secret-change-me",
  "change-me-to-a-long-random-secret",
  "change-me-to-a-strong-password",
  "admin123",
]);

/** An unset or publicly known value counts as missing. */
function secret(name: string): string {
  const value = process.env[name] ?? "";
  return PUBLIC_VALUES.has(value) ? "" : value;
}

export const JWT_SECRET = secret("JWT_SECRET");
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
export const ADMIN_PASSWORD = secret("ADMIN_PASSWORD");
export const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "*";
export const PORT = Number(process.env.PORT ?? 5000);

export const SMTP_HOST = process.env.SMTP_HOST ?? "smtp.gmail.com";
export const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465);
export const SMTP_USER = process.env.SMTP_USER ?? "";
export const SMTP_PASS = (process.env.SMTP_PASS ?? "").replace(/\s+/g, "");
export const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? (SMTP_USER || "ziadelsayed046@gmail.com");
export const DASHBOARD_URL =
  process.env.DASHBOARD_URL ?? "https://ziad-elsayed-eg.vercel.app/admin/messages";
