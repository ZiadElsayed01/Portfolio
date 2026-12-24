import { Schema, model } from "mongoose";

/** One document holds the site's editable texts. Its shape is checked in the route. */
const settingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true, minimize: false },
);

export const SettingsModel = model("Settings", settingsSchema);
