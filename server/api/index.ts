import app from "../src/app.js";

// Vercel puts the visitor's address in X-Forwarded-For and drops any value the
// client sent, so the rate limiter can trust that one hop. Set it here only:
// without that proxy in front, the header could be forged.
app.set("trust proxy", 1);

// Vercel serverless entry (catch-all). Every request under /api/* lands here
// with the original URL preserved, so Express routing works as defined.
export default app;
