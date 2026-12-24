import { ImageModel } from "../models/Image.js";
import { ProjectModel } from "../models/Project.js";

/** A form left open keeps its new uploads this long before they count as unused. */
const GRACE_MS = 24 * 60 * 60 * 1000;

const STORED_IMAGE = /\/api\/images\/([a-f0-9]{24})$/i;

/**
 * Deletes uploads that no project points at: pictures removed from a gallery,
 * deleted projects and forms that were cancelled after uploading.
 */
export async function pruneUnusedImages(): Promise<void> {
  try {
    const projects = await ProjectModel.find()
      .select("banner websiteImages dashboardImages")
      .lean()
      .exec();
    const used = projects
      .flatMap((p) => [p.banner, ...(p.websiteImages ?? []), ...(p.dashboardImages ?? [])])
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
