import { mkdtempSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SERVER_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** A throwaway database on a local MongoDB. Never points at a real one. */
export function testDatabaseUri(name: string): string {
  const base = process.env.TEST_MONGODB_URI ?? "mongodb://127.0.0.1:27017";
  const url = new URL(base);
  if (!["127.0.0.1", "localhost"].includes(url.hostname)) {
    throw new Error("TEST_MONGODB_URI must point at a local MongoDB: tests drop the database");
  }
  url.pathname = `/portfolio-test-${name}-${process.pid}`;
  return url.toString();
}

/** Starts the Vercel entry point, the same app production runs. */
export async function startApp(env: Record<string, string | undefined>) {
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  // Keep dotenv from reading a developer's real server/.env.
  process.chdir(mkdtempSync(path.join(tmpdir(), "portfolio-test-")));

  const { default: app } = await import("../api/index.js");
  const { default: mongoose } = await import("mongoose");
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  async function call(
    method: string,
    url: string,
    options: { body?: unknown; raw?: string; token?: string; ip?: string } = {},
  ) {
    const headers: Record<string, string> = {};
    if (options.token) headers.Authorization = `Bearer ${options.token}`;
    if (options.ip) headers["X-Forwarded-For"] = options.ip;
    const body = options.raw ?? (options.body ? JSON.stringify(options.body) : undefined);
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const res = await fetch(`${base}${url}`, {
      method,
      headers,
      body,
      signal: AbortSignal.timeout(5000),
    });
    return { status: res.status, headers: res.headers, body: (await res.json()) as any };
  }

  async function stop() {
    server.closeAllConnections();
    server.close();
    if (mongoose.connection.readyState === 1) await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }

  return { call, stop, mongoose, base };
}
