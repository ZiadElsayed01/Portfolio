import { rateLimit, type ClientRateLimitInfo, type Options, type Store } from "express-rate-limit";
import { RateLimitModel } from "../models/RateLimit.js";

/**
 * Keeps the counters in MongoDB. On Vercel each function instance has its own
 * memory and loses it on a cold start, so an in-memory count would not hold.
 */
class MongoStore implements Store {
  localKeys = false;
  private windowMs = 0;

  constructor(readonly prefix: string) {}

  init(options: Options): void {
    this.windowMs = options.windowMs;
  }

  async increment(key: string): Promise<ClientRateLimitInfo> {
    // One atomic update, so parallel requests cannot share a count. An expired
    // counter starts again, without waiting for MongoDB to delete it.
    const live = { $gt: ["$resetAt", "$$NOW"] };
    const counter = await RateLimitModel.collection.findOneAndUpdate(
      { _id: this.id(key) },
      [
        {
          $set: {
            hits: { $cond: [live, { $add: ["$hits", 1] }, 1] },
            resetAt: { $cond: [live, "$resetAt", { $add: ["$$NOW", this.windowMs] }] },
          },
        },
      ],
      { upsert: true, returnDocument: "after" },
    );
    return { totalHits: counter?.hits, resetTime: counter?.resetAt };
  }

  async decrement(key: string): Promise<void> {
    await RateLimitModel.collection.updateOne(
      { _id: this.id(key), hits: { $gt: 0 } },
      { $inc: { hits: -1 } },
    );
  }

  async resetKey(key: string): Promise<void> {
    await RateLimitModel.collection.deleteOne({ _id: this.id(key) });
  }

  private id(key: string) {
    // The driver's default type for _id is ObjectId; these ids are strings.
    return `${this.prefix}${key}` as never;
  }
}

function limiter(name: string, options: Partial<Options> & { error: string }) {
  const { error, ...rest } = options;
  return rateLimit({
    ...rest,
    store: new MongoStore(`${name}:`),
    message: { error },
    standardHeaders: "draft-7",
    legacyHeaders: false,
  });
}

/** 10 wrong passwords per address in 15 minutes. Successful logins are free. */
export const loginLimiter = limiter("login", {
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  error: "Too many login attempts. Try again in 15 minutes.",
});

/** 5 contact messages per address per hour. */
export const contactLimiter = limiter("contact", {
  windowMs: 60 * 60 * 1000,
  limit: 5,
  error: "Too many messages. Please try again later.",
});
