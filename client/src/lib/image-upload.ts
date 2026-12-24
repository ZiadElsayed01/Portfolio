import { api } from "@/lib/api/client";

/** Lets a form wait for every picture still on its way. */
export const UPLOAD_KEY = ["upload-image"];

const MAX_WIDTH = 1920;
/** Full-page screenshots are very tall, so height gets much more room than width. */
const MAX_HEIGHT = 8000;
const MAX_BYTES = 3 * 1024 * 1024;
const SENDABLE = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

function encode(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

/** Makes a picture small enough for the public site before it is uploaded. */
async function shrink(file: Blob): Promise<Blob> {
  // Redrawing a GIF would drop its animation.
  if (file.type === "image/gif") return file;

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This file is not a picture the browser can read.");
  });
  const scale = Math.min(1, MAX_WIDTH / bitmap.width, MAX_HEIGHT / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let result = await encode(canvas, "image/webp", 0.85);
  // Some browsers cannot write WebP and hand back a PNG instead.
  if (result?.type !== "image/webp") {
    // JPEG has no transparency, so paint white behind the picture.
    context.globalCompositeOperation = "destination-over";
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    result = await encode(canvas, "image/jpeg", 0.85);
  }

  const keepOriginal = scale === 1 && SENDABLE.includes(file.type);
  if (!result) return file;
  return keepOriginal && file.size <= result.size ? file : result;
}

/** Shrinks and uploads one picture, and returns the address to save. */
export async function uploadPicture(file: Blob): Promise<string> {
  const picture = await shrink(file);
  if (picture.size > MAX_BYTES) throw new Error("The picture is larger than 3 MB.");
  return (await api.uploadImage(picture)).url;
}
