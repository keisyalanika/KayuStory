-- CreateTable
CREATE TABLE "order_logs" (
    "id" BIGSERIAL NOT NULL,
    "order_id" VARCHAR(255) NOT NULL,
    "lane" VARCHAR(255) NOT NULL,
    "message" TEXT NOT NULL,
    "logged_at" TIMESTAMP(0),
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "order_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_photos" (
    "id" BIGSERIAL NOT NULL,
    "order_id" VARCHAR(255) NOT NULL,
    "path" VARCHAR(255) NOT NULL,
    "sort_order" SMALLINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "order_photos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_revision_notes" (
    "id" BIGSERIAL NOT NULL,
    "order_id" VARCHAR(255) NOT NULL,
    "note" TEXT NOT NULL,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "order_revision_notes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" VARCHAR(255) NOT NULL,
    "product_id" BIGINT,
    "customer_name" VARCHAR(255),
    "phone" VARCHAR(255),
    "address" TEXT,
    "street" VARCHAR(255),
    "benchmark" VARCHAR(255),
    "province" VARCHAR(255),
    "city" VARCHAR(255),
    "district" VARCHAR(255),
    "subdistrict" VARCHAR(255),
    "postal_code" VARCHAR(20),
    "courier_note" TEXT,
    "product_name" VARCHAR(255),
    "variant_color" VARCHAR(255),
    "moment" VARCHAR(255),
    "custom_text" TEXT,
    "production_speed" VARCHAR(255),
    "production_speed_cost" INTEGER NOT NULL DEFAULT 0,
    "grafir_option" VARCHAR(255),
    "grafir_cost" INTEGER NOT NULL DEFAULT 0,
    "has_card" BOOLEAN NOT NULL DEFAULT false,
    "card_message" TEXT,
    "price" INTEGER NOT NULL DEFAULT 0,
    "ongkir" INTEGER NOT NULL DEFAULT 0,
    "courier" VARCHAR(255),
    "total" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(40),
    "ordered_at" DATE,
    "photo_url" VARCHAR(255),
    "draft_url" VARCHAR(255),
    "payment_method" VARCHAR(255),
    "drive_folder" VARCHAR(255),
    "sheet_row" INTEGER,
    "has_reviewed" BOOLEAN NOT NULL DEFAULT false,
    "resi" VARCHAR(255),
    "midtrans_order_id" VARCHAR(255),
    "midtrans_token" VARCHAR(255),
    "midtrans_redirect_url" VARCHAR(500),
    "midtrans_transaction_id" VARCHAR(255),
    "midtrans_transaction_status" VARCHAR(50),
    "midtrans_payment_type" VARCHAR(50),
    "midtrans_fraud_status" VARCHAR(50),
    "midtrans_paid_at" TIMESTAMP(0),
    "midtrans_updated_at" TIMESTAMP(0),
    "data" JSONB NOT NULL,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_colors" (
    "id" BIGSERIAL NOT NULL,
    "product_id" BIGINT NOT NULL,
    "code" VARCHAR(255) NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "label" VARCHAR(255),
    "hex" VARCHAR(20) NOT NULL,
    "border_hex" VARCHAR(20),
    "tone" VARCHAR(255),
    "description" TEXT,
    "image_url" VARCHAR(255),
    "sort_order" SMALLINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "product_colors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_features" (
    "id" BIGSERIAL NOT NULL,
    "product_id" BIGINT NOT NULL,
    "label" VARCHAR(255) NOT NULL,
    "sort_order" SMALLINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "product_features_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" BIGINT NOT NULL,
    "name" VARCHAR(255),
    "title_formatted" VARCHAR(255),
    "badge" VARCHAR(255),
    "tag" VARCHAR(255),
    "description" TEXT,
    "price" INTEGER NOT NULL DEFAULT 0,
    "normal_price" INTEGER NOT NULL DEFAULT 0,
    "image_url" VARCHAR(255),
    "lineup_url" VARCHAR(255),
    "material" VARCHAR(255),
    "capacity" VARCHAR(255),
    "charger" VARCHAR(255),
    "lead_time" VARCHAR(255),
    "data" JSONB NOT NULL,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reviews" (
    "id" VARCHAR(255) NOT NULL,
    "order_id" VARCHAR(255),
    "product_id" BIGINT,
    "user_name" VARCHAR(255),
    "product_name" VARCHAR(255),
    "rating" SMALLINT NOT NULL DEFAULT 5,
    "reviewed_at" DATE,
    "comment" TEXT,
    "photo_url" VARCHAR(255),
    "verified_buyer" BOOLEAN NOT NULL DEFAULT true,
    "data" JSONB NOT NULL,
    "created_at" TIMESTAMP(0),
    "updated_at" TIMESTAMP(0),

    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "order_logs_order_id_logged_at_index" ON "order_logs"("order_id", "logged_at");

-- CreateIndex
CREATE INDEX "order_photos_order_id_sort_order_index" ON "order_photos"("order_id", "sort_order");

-- CreateIndex
CREATE INDEX "order_revision_notes_order_id_index" ON "order_revision_notes"("order_id");

-- CreateIndex
CREATE INDEX "orders_ordered_at_index" ON "orders"("ordered_at");

-- CreateIndex
CREATE INDEX "orders_product_id_index" ON "orders"("product_id");

-- CreateIndex
CREATE INDEX "orders_status_index" ON "orders"("status");

-- CreateIndex
CREATE INDEX "orders_midtrans_transaction_status_index" ON "orders"("midtrans_transaction_status");

-- CreateIndex
CREATE INDEX "product_colors_product_id_sort_order_index" ON "product_colors"("product_id", "sort_order");

-- CreateIndex
CREATE UNIQUE INDEX "product_colors_product_id_code_unique" ON "product_colors"("product_id", "code");

-- CreateIndex
CREATE INDEX "product_features_product_id_sort_order_index" ON "product_features"("product_id", "sort_order");

-- CreateIndex
CREATE INDEX "reviews_order_id_index" ON "reviews"("order_id");

-- CreateIndex
CREATE INDEX "reviews_product_id_index" ON "reviews"("product_id");

-- CreateIndex
CREATE INDEX "reviews_rating_index" ON "reviews"("rating");

-- AddForeignKey
ALTER TABLE "order_logs" ADD CONSTRAINT "order_logs_order_id_foreign" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "order_photos" ADD CONSTRAINT "order_photos_order_id_foreign" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "order_revision_notes" ADD CONSTRAINT "order_revision_notes_order_id_foreign" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_product_id_foreign" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "product_colors" ADD CONSTRAINT "product_colors_product_id_foreign" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "product_features" ADD CONSTRAINT "product_features_product_id_foreign" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_product_id_foreign" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
