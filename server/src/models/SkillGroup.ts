import { Schema, model, type InferSchemaType } from "mongoose";

const localizedSchema = new Schema(
  {
    en: { type: String, default: "" },
    ar: { type: String, default: "" },
  },
  { _id: false },
);

const skillGroupSchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    items: { type: [String], default: [] },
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

export type SkillGroup = InferSchemaType<typeof skillGroupSchema>;

export const SkillGroupModel = model("SkillGroup", skillGroupSchema);

export default SkillGroupModel;
