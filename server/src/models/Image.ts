import { Schema, model, type InferSchemaType } from "mongoose";

/**
 * Uploaded project pictures. They live in MongoDB because Vercel does not keep
 * files written to disk, and this way no extra storage service is needed.
 */
const imageSchema = new Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type Image = InferSchemaType<typeof imageSchema>;

export const ImageModel = model("Image", imageSchema);
