-- CreateTable
CREATE TABLE "shipping_zones" (
    "id" VARCHAR(50) NOT NULL,
    "label" VARCHAR(100) NOT NULL,
    "min_cost" INTEGER NOT NULL DEFAULT 0,
    "max_cost" INTEGER NOT NULL DEFAULT 0,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(0) NOT NULL,

    CONSTRAINT "shipping_zones_pkey" PRIMARY KEY ("id")
);
