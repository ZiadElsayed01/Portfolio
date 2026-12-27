import { Schema, model, type InferSchemaType } from "mongoose";

const localizedSchema = new Schema(
  {
    en: { type: String, default: "" },
    ar: { type: String, default: "" },
  },
  { _id: false },
);

const experienceSchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    role: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    company: { type: String, default: "" },
    logo: { type: String, default: "" },
    type: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    period: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    bullets: { type: [localizedSchema], default: [] },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    id: false,
    toJSON: {
      transform: (_doc, ret: Record<string, any>) => {
        const id = ret._id?.toString();
        ret._id = id;
        if (ret.id === undefined) ret.id = id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export type Experience = InferSchemaType<typeof experienceSchema>;

export const ExperienceModel = model("Experience", experienceSchema);

export default ExperienceModel;
