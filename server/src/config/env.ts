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
