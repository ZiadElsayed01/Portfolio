import dotenv from "dotenv";

dotenv.config();

export const MONGODB_URI = process.env.MONGODB_URI ?? "";
export const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";
export const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "*";
export const PORT = Number(process.env.PORT ?? 5000);
