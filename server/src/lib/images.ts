import { ExperienceModel } from "../models/Experience.js";
import { ImageModel } from "../models/Image.js";
import { ProjectModel } from "../models/Project.js";
import { SettingsModel } from "../models/Settings.js";

/** A form left open keeps its new uploads this long before they count as unused. */
const GRACE_MS = 24 * 60 * 60 * 1000;

const STORED_IMAGE = /\/api\/images\/([a-f0-9]{24})$/i;

/**
 * Deletes uploads that nothing points at: pictures removed from a gallery or the
 * site content, deleted projects and forms cancelled after uploading.
 */
export async function pruneUnusedImages(): Promise<void> {
  try {
    const projects = await ProjectModel.find()
      .select("banner websiteImages dashboardImages")
      .lean()
      .exec();
    const experiences = await ExperienceModel.find().select("logo").lean().exec();
    // The site content holds pictures too, such as the portrait on the home page.
    const settings = await SettingsModel.find().lean().exec();
    const used = [
      ...projects.flatMap((p) => [
        p.banner,
        ...(p.websiteImages ?? []),
        ...(p.dashboardImages ?? []),
      ]),
      ...experiences.map((e) => e.logo),
      ...settings.flatMap((s) => Object.values(s.data as object).filter((v) => typeof v === "string")),
    ]
      .map((url) => STORED_IMAGE.exec(url ?? "")?.[1])
      .filter((id) => id !== undefined);
    await ImageModel.deleteMany({
      _id: { $nin: used },
      createdAt: { $lt: new Date(Date.now() - GRACE_MS) },
    }).exec();
  } catch (error) {
    // The save itself worked; leftover pictures are tried again next time.
    console.error("Could not remove unused images:", error);
  }
}
