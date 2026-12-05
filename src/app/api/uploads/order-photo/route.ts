import { NextResponse } from "next/server";

import {
  CloudinaryNotConfiguredError,
  isCloudinaryConfigured,
  uploadImageToCloudinary,
  validateImageFile,
} from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Upload foto belum tersedia karena Cloudinary belum dikonfigurasi.",
      },
      { status: 503 },
    );
  }

  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Data upload tidak valid." },
      { status: 400 },
    );
  }

  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File gambar tidak ditemukan." },
      { status: 400 },
    );
  }

  const validationError = validateImageFile(file);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 415 });
  }

  try {
    const uploaded = await uploadImageToCloudinary(
      file,
      process.env.CLOUDINARY_ORDER_FOLDER ?? "kayustory/orders",
    );

    return NextResponse.json(uploaded);
  } catch (error) {
    console.error("[cloudinary] order photo upload failed:", error);

    if (error instanceof CloudinaryNotConfiguredError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }

    return NextResponse.json(
      { error: "Gagal mengunggah foto pesanan ke Cloudinary." },
      { status: 500 },
    );
  }
}
