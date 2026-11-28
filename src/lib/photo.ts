"use client";

import type { PhotoInput } from "./fridge-vision";

const MAX_EDGE = 1568; // bigger images get downscaled by the API anyway; smaller upload, same result

/** Shrinks a phone photo to a JPEG the API reads well, and returns it as base64. */
export async function preparePhoto(file: File): Promise<{ photo: PhotoInput; previewUrl: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas non disponibile");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  return { photo: { base64: dataUrl.slice(dataUrl.indexOf(",") + 1), mediaType: "image/jpeg" }, previewUrl: dataUrl };
}
