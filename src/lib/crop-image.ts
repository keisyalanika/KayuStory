import type { Area } from "react-easy-crop";

function loadImage(imageSrc: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Gagal memuat foto."));
    image.src = imageSrc;
  });
}

export async function getCroppedImageBlob(
  imageSrc: string,
  crop: Area,
  maxSize = 1200,
): Promise<Blob> {
  const image = await loadImage(imageSrc);
  const size = Math.max(
    1,
    Math.min(maxSize, Math.round(Math.min(crop.width, crop.height))),
  );
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas tidak didukung oleh browser ini.");
  }

  context.imageSmoothingQuality = "high";
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, size, size);
  context.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    size,
    size,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Gagal memproses hasil crop."));
        }
      },
      "image/jpeg",
      0.92,
    );
  });
}
