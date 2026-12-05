import "server-only";

import { v2 as cloudinary } from "cloudinary";

export const CLOUDINARY_MAX_BYTES = 5 * 1024 * 1024;

export const CLOUDINARY_ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export class CloudinaryNotConfiguredError extends Error {
  constructor() {
    super(
      "Cloudinary belum dikonfigurasi. Isi CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET di .env.",
    );
    this.name = "CloudinaryNotConfiguredError";
  }
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

export function validateImageFile(file: File): string | null {
  if (!CLOUDINARY_ALLOWED_TYPES.has(file.type)) {
    return "Format gambar harus JPG, PNG, atau WebP.";
  }

  if (file.size > CLOUDINARY_MAX_BYTES) {
    return "Ukuran gambar maksimal 5MB.";
  }

  return null;
}

/**
 * Uploads the original image bytes without any transformation, quality, or
 * format parameter. Cloudinary keeps the source asset as-is.
 */
export async function uploadImageToCloudinary(
  file: File,
  folder: string,
): Promise<{ url: string; publicId: string }> {
  if (!isCloudinaryConfigured()) {
    throw new CloudinaryNotConfiguredError();
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  const buffer = Buffer.from(await file.arrayBuffer());
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  const uploaded = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
  });

  return {
    url: uploaded.secure_url,
    publicId: uploaded.public_id,
  };
}
