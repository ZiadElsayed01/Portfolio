import { Schema, model, type InferSchemaType } from "mongoose";

const localizedSchema = new Schema(
  {
    en: { type: String, default: "" },
    ar: { type: String, default: "" },
  },
  { _id: false },
);

export const PROJECT_CATEGORIES = ["team", "freelance", "personal"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    titleAr: { type: String, default: "" },
    category: { type: String, enum: ["", ...PROJECT_CATEGORIES], default: "" },
    year: { type: String, default: "" },
    description: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    longDescription: { type: localizedSchema, default: () => ({ en: "", ar: "" }) },
    technologies: { type: [String], default: [] },
    banner: { type: String, default: "" },
    dashboardImages: { type: [String], default: [] },
    websiteImages: { type: [String], default: [] },
    demo: { type: String, default: "" },
    dashboard: { type: String, default: "" },
    github: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    privateDashboard: { type: Boolean, default: false },
    testingCredentials: { type: localizedSchema },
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

export type Project = InferSchemaType<typeof projectSchema>;

export const ProjectModel = model("Project", projectSchema);

export default ProjectModel;
