import { NextResponse } from "next/server";

import {
  CloudinaryNotConfiguredError,
  isCloudinaryConfigured,
  uploadImageToCloudinary,
  validateImageFile,
} from "@/lib/cloudinary";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json(
      { error: "Sesi admin tidak valid. Silakan masuk kembali." },
      { status: 401 },
    );
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Cloudinary belum dikonfigurasi. Isi CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET di .env, atau gunakan URL manual.",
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
      process.env.CLOUDINARY_FOLDER ?? "kayustory/products",
    );

    return NextResponse.json(uploaded);
  } catch (error) {
    console.error("[cloudinary] admin upload failed:", error);

    if (error instanceof CloudinaryNotConfiguredError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }

    return NextResponse.json(
      { error: "Gagal mengunggah gambar ke Cloudinary." },
      { status: 500 },
    );
  }
}
