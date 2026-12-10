import app from "../src/app.js";

// Vercel serverless entry (catch-all). Every request under /api/* lands here
// with the original URL preserved, so Express routing works as defined.
export default app;
