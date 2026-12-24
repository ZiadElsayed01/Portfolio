import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import jwt from "jsonwebtoken";
import { startApp, testDatabaseUri } from "./helpers.js";

const SECRET = "a-test-only-secret-that-is-long-enough";
/** The first bytes of a PNG file followed by filler: enough to pass as one. */
const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");

describe("image uploads and form validation", () => {
  let app: Awaited<ReturnType<typeof startApp>>;
  const token = jwt.sign({ email: "owner@example.org" }, SECRET);

  before(async () => {
    app = await startApp({ MONGODB_URI: testDatabaseUri("images"), JWT_SECRET: SECRET });
    await app.call("GET", "/api/health");
  });
  after(() => app.stop());

  beforeEach(async () => {
    await app.mongoose.connection.dropDatabase();
    await app.mongoose.syncIndexes();
  });

  const upload = (body: Buffer, type = "image/png", auth: string | null = token) =>
    fetch(`${app.base}/api/images`, {
      method: "POST",
      headers: { "Content-Type": type, ...(auth ? { Authorization: `Bearer ${auth}` } : {}) },
      body,
    });
  const uploadUrl = async () => ((await (await upload(PNG)).json()) as { url: string }).url;
  const status = async (url: string) => (await fetch(`${app.base}${url}`)).status;
  const age = () =>
    app.mongoose.connection
      .collection("images")
      .updateMany({}, { $set: { createdAt: new Date(Date.now() - 25 * 60 * 60 * 1000) } });
  const project = (extra: object = {}) =>
    app.call("POST", "/api/projects", { token, body: { slug: "demo", title: "Demo", ...extra } });

  test("stores a picture and serves the same bytes back with long caching", async () => {
    const url = await uploadUrl();
    const res = await fetch(`${app.base}${url}`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "image/png");
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.match(res.headers.get("cache-control") ?? "", /immutable/);
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), PNG);
  });

  test("only the admin can upload", async () => {
    assert.equal((await upload(PNG, "image/png", null)).status, 401);
  });

  test("refuses anything that is not a picture, whatever the header says", async () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script/></svg>');
    assert.equal((await upload(svg, "image/svg+xml")).status, 400);
    assert.equal((await upload(Buffer.from("<html>not a picture</html>"))).status, 400);
    assert.equal((await upload(PNG, "application/pdf")).status, 400);
  });

  test("refuses a picture over the size limit", async () => {
    const big = Buffer.concat([PNG, Buffer.alloc(3 * 1024 * 1024)]);
    assert.equal((await upload(big)).status, 413);
  });

  test("answers 404 for a picture that does not exist", async () => {
    assert.equal(await status("/api/images/not-an-id"), 404);
    assert.equal(await status("/api/images/0123456789abcdef01234567"), 404);
  });

  test("removes old uploads that no project uses, and keeps the used ones", async () => {
    const [banner, gallery, shot, dropped] = [
      await uploadUrl(),
      await uploadUrl(),
      await uploadUrl(),
      await uploadUrl(),
    ];
    await age();
    const created = await project({
      banner,
      websiteImages: [`https://api.example.org${gallery}`, dropped],
      dashboardImages: [shot],
    });
    assert.equal(created.status, 201);
    assert.equal(await status(dropped), 200);

    await app.call("PUT", `/api/projects/${created.body._id}`, {
      token,
      body: { websiteImages: [gallery] },
    });
    assert.equal(await status(dropped), 404);
    for (const url of [banner, gallery, shot]) assert.equal(await status(url), 200);

    await app.call("DELETE", `/api/projects/${created.body._id}`, { token });
    for (const url of [banner, gallery, shot]) assert.equal(await status(url), 404);
  });

  test("keeps a new upload that no project uses yet", async () => {
    const url = await uploadUrl();
    await project();
    assert.equal(await status(url), 200);
  });

  test("names the field a project is refused for", async () => {
    const bad = await project({ slug: "has spaces", demo: "javascript:alert(1)" });
    assert.equal(bad.status, 400);
    assert.match(bad.body.error, /slug/);
    assert.match(bad.body.error, /demo/);
    assert.equal((await project({ demo: "", github: "https://github.com/x/y" })).status, 201);
  });

  test("limits how long a contact message can be", async () => {
    const send = (message: string) =>
      app.call("POST", "/api/messages", {
        body: { name: " Visitor ", email: " visitor@example.org ", message },
        ip: "203.0.113.9",
      });
    assert.equal((await send("x".repeat(5001))).status, 400);
    assert.equal((await send("   ")).status, 400);
    const ok = await send("Hello");
    assert.equal(ok.status, 201);
    assert.equal(ok.body.name, "Visitor");
    assert.equal(ok.body.email, "visitor@example.org");
  });
});
