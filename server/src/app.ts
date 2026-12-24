import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { CORS_ORIGIN } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.js";
import authRouter from "./routes/auth.js";
import experienceRouter from "./routes/experience.js";
import imagesRouter from "./routes/images.js";
import messagesRouter from "./routes/messages.js";
import projectsRouter from "./routes/projects.js";
import settingsRouter from "./routes/settings.js";
import skillsRouter from "./routes/skills.js";

const app = express();

app.disable("x-powered-by");
app.use((_req, res, next) => {
  // The API only returns data: never sniff it into another type or leak its URLs.
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});

const allowedOrigins = CORS_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin:
      allowedOrigins.length === 0 || allowedOrigins.includes("*") ? true : allowedOrigins,
    credentials: true,
  }),
);

app.use(express.json());

// Ensure the database is connected before handling any API request so that
// serverless cold starts connect first.
app.use("/api", async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/skills", skillsRouter);
app.use("/api/experience", experienceRouter);
app.use("/api/messages", messagesRouter);
app.use("/api/images", imagesRouter);
app.use("/api/settings", settingsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
