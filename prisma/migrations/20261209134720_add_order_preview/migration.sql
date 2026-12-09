-- AlterTable
ALTER TABLE "orders" ADD COLUMN     "is_need_preview" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "preview_video_url" VARCHAR(500);
