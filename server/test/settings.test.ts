import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import jwt from "jsonwebtoken";
import { startApp, testDatabaseUri } from "./helpers.js";

const SECRET = "a-test-only-secret-that-is-long-enough";
const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");

const text = (en: string, ar = "") => ({ en, ar });
const content = {
  greeting: text("Hi", "أهلاً"),
  name: text("Ziad", "زياد"),
  role: text("Developer"),
  tagline: text("I build things."),
  stack: "React",
  years: "2+",
  heroImage: "",
  aboutImage: "",
  aboutSubtitle: text("Engineer"),
  bio1: text("One"),
  bio2: text(""),
  degree: text("BSc"),
  school: text("SCU"),
  studyPeriod: text("2020 - 2025"),
  gpa: text(""),
  location: text("Cairo", "القاهرة"),
  email: "me@example.org",
  phone: "+20 100 000 0000",
  github: "https://github.com/example",
  linkedin: "",
};

describe("site content", () => {
  let app: Awaited<ReturnType<typeof startApp>>;
  const token = jwt.sign({ email: "owner@example.org" }, SECRET);

  before(async () => {
    app = await startApp({ MONGODB_URI: testDatabaseUri("settings"), JWT_SECRET: SECRET });
    await app.call("GET", "/api/health");
  });
  after(() => app.stop());

  beforeEach(async () => {
    await app.mongoose.connection.dropDatabase();
    await app.mongoose.syncIndexes();
  });

  const save = (body: object) => app.call("PUT", "/api/settings", { token, body });
  const read = async () => (await app.call("GET", "/api/settings")).body;

  test("is empty until the first save, then returns what was saved", async () => {
    assert.deepEqual(await read(), {});
    assert.equal((await save(content)).status, 200);
    assert.deepEqual(await read(), content);
    assert.equal((await save({ ...content, years: "3+" })).status, 200);
    assert.equal((await read()).years, "3+");
  });

  test("only the admin can change it", async () => {
    assert.equal((await app.call("PUT", "/api/settings", { body: content })).status, 401);
    assert.deepEqual(await read(), {});
  });

  test("names the field it refuses, and saves nothing", async () => {
    const bad = await save({
      ...content,
      email: "not an email",
      github: "javascript:alert(1)",
      phone: "call me",
      name: text(""),
    });
    assert.equal(bad.status, 400);
    for (const field of ["email", "github", "phone", "name"]) {
      assert.match(bad.body.error, new RegExp(field));
    }
    assert.deepEqual(await read(), {});
  });

  test("keeps the pictures it uses when unused uploads are removed", async () => {
    const upload = async () => {
      const res = await fetch(`${app.base}/api/images`, {
        method: "POST",
        headers: { "Content-Type": "image/png", Authorization: `Bearer ${token}` },
        body: PNG,
      });
      return ((await res.json()) as { url: string }).url;
    };
    const status = async (url: string) => (await fetch(`${app.base}${url}`)).status;
    const [hero, about, unused] = [await upload(), await upload(), await upload()];
    await app.mongoose.connection
      .collection("images")
      .updateMany({}, { $set: { createdAt: new Date(Date.now() - 25 * 60 * 60 * 1000) } });

    await save({ ...content, heroImage: hero, aboutImage: about });
    assert.equal(await status(unused), 404);
    assert.equal(await status(hero), 200);

    // A project save prunes too, and must not take the site's pictures with it.
    await app.call("POST", "/api/projects", { token, body: { slug: "x", title: "X" } });
    assert.equal(await status(hero), 200);
    assert.equal(await status(about), 200);
  });
});
