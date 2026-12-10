import app from "./app.js";
import { connectDB } from "./config/db.js";
import { PORT } from "./config/env.js";

async function start(): Promise<void> {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Portfolio API listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

void start();
