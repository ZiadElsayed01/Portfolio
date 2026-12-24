import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import bcrypt from "bcryptjs";
import { startApp, testDatabaseUri } from "./helpers.js";

const EMAIL = "owner@example.org";
const PASSWORD = "correct horse battery staple";
const message = { name: "Visitor", email: "visitor@example.org", message: "Hello" };

describe("admin login, contact form and saving", () => {
  let app: Awaited<ReturnType<typeof startApp>>;

  before(async () => {
    app = await startApp({
      MONGODB_URI: testDatabaseUri("security"),
      JWT_SECRET: "a-test-only-secret-that-is-long-enough",
    });
    await app.call("GET", "/api/health");
  });
  after(() => app.stop());

  beforeEach(async () => {
    await app.mongoose.connection.dropDatabase();
    await app.mongoose.syncIndexes();
    await app.mongoose.model("Admin").create({
      email: EMAIL,
      passwordHash: await bcrypt.hash(PASSWORD, 4),
    });
  });

  const login = (password: string, ip = "203.0.113.1") =>
    app.call("POST", "/api/auth/login", { body: { email: EMAIL, password }, ip });

  const adminToken = async () => (await login(PASSWORD)).body.token as string;

  test("blocks an address after 10 failed logins, even with the right password", async () => {
    for (let i = 0; i < 10; i++) assert.equal((await login("wrong")).status, 401);
    const blocked = await login(PASSWORD);
    assert.equal(blocked.status, 429);
    assert.match(blocked.body.error, /too many/i);
    assert.ok(Number(blocked.headers.get("retry-after")) > 0);
  });

  test("parallel guesses cannot slip past the limit", async () => {
    const results = await Promise.all(Array.from({ length: 30 }, () => login("wrong")));
    assert.equal(results.filter((r) => r.status === 401).length, 10);
    assert.equal(results.filter((r) => r.status === 429).length, 20);
  });

  test("successful logins do not use up the limit", async () => {
    for (let i = 0; i < 15; i++) assert.equal((await login(PASSWORD)).status, 200);
  });

  test("one blocked address does not block another", async () => {
    for (let i = 0; i < 11; i++) await login("wrong", "203.0.113.1");
    assert.equal((await login(PASSWORD, "198.51.100.7")).status, 200);
  });

  test("the block lifts when the window ends", async () => {
    for (let i = 0; i < 11; i++) await login("wrong");
    await app.mongoose.connection
      .collection("ratelimits")
      .updateMany({}, { $set: { resetAt: new Date(Date.now() - 1000) } });
    assert.equal((await login(PASSWORD)).status, 200);
  });

  test("accepts 5 contact messages per address, then refuses", async () => {
    const send = () => app.call("POST", "/api/messages", { body: message, ip: "203.0.113.9" });
    for (let i = 0; i < 5; i++) assert.equal((await send()).status, 201);
    assert.equal((await send()).status, 429);
    const saved = await app.mongoose.model("Message").countDocuments();
    assert.equal(saved, 5);
  });

  test("reading messages as admin is not rate limited", async () => {
    const token = await adminToken();
    for (let i = 0; i < 8; i++) {
      assert.equal((await app.call("GET", "/api/messages", { token })).status, 200);
    }
  });

  test("a duplicate slug answers 409 and the server keeps running", async () => {
    const token = await adminToken();
    const create = () =>
      app.call("POST", "/api/projects", { token, body: { slug: "demo", title: "Demo" } });
    assert.equal((await create()).status, 201);
    const second = await create();
    assert.equal(second.status, 409);
    assert.match(second.body.error, /slug/);
    assert.equal((await app.call("GET", "/api/projects")).status, 200);
  });

  test("renaming a project onto another slug answers 409", async () => {
    const token = await adminToken();
    await app.call("POST", "/api/projects", { token, body: { slug: "one", title: "One" } });
    const two = await app.call("POST", "/api/projects", {
      token,
      body: { slug: "two", title: "Two" },
    });
    const res = await app.call("PUT", `/api/projects/${two.body._id}`, {
      token,
      body: { slug: "one" },
    });
    assert.equal(res.status, 409);
  });

  test("a save the database rejects answers 400", async () => {
    const token = await adminToken();
    const res = await app.call("POST", "/api/projects", {
      token,
      body: { slug: "   ", title: "Blank slug" },
    });
    assert.equal(res.status, 400);
  });

  test("broken JSON answers 400 without internal details", async () => {
    const res = await app.call("POST", "/api/messages", { raw: "{nope" });
    assert.equal(res.status, 400);
    assert.equal(res.body.error, "Invalid request body");
  });
});
