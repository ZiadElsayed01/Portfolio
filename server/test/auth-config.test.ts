import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { after, before, describe, test } from "node:test";
import path from "node:path";
import jwt from "jsonwebtoken";
import { SERVER_ROOT, startApp, testDatabaseUri } from "./helpers.js";

describe("without a JWT_SECRET", () => {
  let app: Awaited<ReturnType<typeof startApp>>;

  before(async () => {
    app = await startApp({ MONGODB_URI: testDatabaseUri("nosecret"), JWT_SECRET: undefined });
  });
  after(() => app.stop());

  test("a token signed with the old built-in secret is not accepted", async () => {
    const forged = jwt.sign({ email: "evil@example.com" }, "dev-secret-change-me");
    const res = await app.call("GET", "/api/messages", { token: forged });
    assert.equal(res.status, 503);
  });

  test("admin login is turned off", async () => {
    const res = await app.call("POST", "/api/auth/login", {
      body: { email: "a@b.co", password: "x" },
    });
    assert.equal(res.status, 503);
  });

  test("the public site keeps working", async () => {
    const res = await app.call("GET", "/api/projects");
    assert.equal(res.status, 200);
  });
});

describe("seed script", () => {
  for (const [label, password] of [
    ["no ADMIN_PASSWORD", ""],
    ["the example ADMIN_PASSWORD", "change-me-to-a-strong-password"],
  ] as const) {
    test(`refuses to create an admin with ${label}`, () => {
      const run = spawnSync(
        process.execPath,
        ["--import", "tsx", path.join(SERVER_ROOT, "src/seed.ts")],
        {
          cwd: SERVER_ROOT,
          encoding: "utf8",
          timeout: 30_000,
          env: {
            ...process.env,
            MONGODB_URI: testDatabaseUri("seed"),
            ADMIN_EMAIL: "owner@example.org",
            ADMIN_PASSWORD: password,
          },
        },
      );
      assert.equal(run.status, 1, run.stdout);
      assert.match(run.stderr, /ADMIN_PASSWORD/);
    });
  }
});
