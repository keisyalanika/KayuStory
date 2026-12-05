-- CreateTable
CREATE TABLE `order_logs` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `order_id` VARCHAR(255) NOT NULL,
    `lane` VARCHAR(255) NOT NULL,
    `message` TEXT NOT NULL,
    `logged_at` DATETIME(0) NULL,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `order_logs_order_id_logged_at_index`(`order_id`, `logged_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order_photos` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `order_id` VARCHAR(255) NOT NULL,
    `path` VARCHAR(255) NOT NULL,
    `sort_order` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `order_photos_order_id_sort_order_index`(`order_id`, `sort_order`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order_revision_notes` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `order_id` VARCHAR(255) NOT NULL,
    `note` TEXT NOT NULL,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `order_revision_notes_order_id_index`(`order_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orders` (
    `id` VARCHAR(255) NOT NULL,
    `product_id` BIGINT UNSIGNED NULL,
    `customer_name` VARCHAR(255) NULL,
    `phone` VARCHAR(255) NULL,
    `address` TEXT NULL,
    `street` VARCHAR(255) NULL,
    `benchmark` VARCHAR(255) NULL,
    `province` VARCHAR(255) NULL,
    `city` VARCHAR(255) NULL,
    `district` VARCHAR(255) NULL,
    `subdistrict` VARCHAR(255) NULL,
    `postal_code` VARCHAR(20) NULL,
    `courier_note` TEXT NULL,
    `product_name` VARCHAR(255) NULL,
    `variant_color` VARCHAR(255) NULL,
    `moment` VARCHAR(255) NULL,
    `custom_text` TEXT NULL,
    `production_speed` VARCHAR(255) NULL,
    `production_speed_cost` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `grafir_option` VARCHAR(255) NULL,
    `grafir_cost` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `has_card` BOOLEAN NOT NULL DEFAULT false,
    `card_message` TEXT NULL,
    `price` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `ongkir` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `courier` VARCHAR(255) NULL,
    `total` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `status` VARCHAR(40) NULL,
    `ordered_at` DATE NULL,
    `photo_url` VARCHAR(255) NULL,
    `draft_url` VARCHAR(255) NULL,
    `payment_method` VARCHAR(255) NULL,
    `drive_folder` VARCHAR(255) NULL,
    `sheet_row` INTEGER UNSIGNED NULL,
    `has_reviewed` BOOLEAN NOT NULL DEFAULT false,
    `resi` VARCHAR(255) NULL,
    `midtrans_order_id` VARCHAR(255) NULL,
    `midtrans_token` VARCHAR(255) NULL,
    `midtrans_redirect_url` VARCHAR(500) NULL,
    `midtrans_transaction_id` VARCHAR(255) NULL,
    `midtrans_transaction_status` VARCHAR(50) NULL,
    `midtrans_payment_type` VARCHAR(50) NULL,
    `midtrans_fraud_status` VARCHAR(50) NULL,
    `midtrans_paid_at` TIMESTAMP(0) NULL,
    `midtrans_updated_at` TIMESTAMP(0) NULL,
    `data` JSON NOT NULL,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `orders_ordered_at_index`(`ordered_at`),
    INDEX `orders_product_id_foreign`(`product_id`),
    INDEX `orders_status_index`(`status`),
    INDEX `orders_midtrans_transaction_status_index`(`midtrans_transaction_status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `product_colors` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `product_id` BIGINT UNSIGNED NOT NULL,
    `code` VARCHAR(255) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `label` VARCHAR(255) NULL,
    `hex` VARCHAR(20) NOT NULL,
    `border_hex` VARCHAR(20) NULL,
    `tone` VARCHAR(255) NULL,
    `description` TEXT NULL,
    `image_url` VARCHAR(255) NULL,
    `sort_order` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `product_colors_product_id_sort_order_index`(`product_id`, `sort_order`),
    UNIQUE INDEX `product_colors_product_id_code_unique`(`product_id`, `code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `product_features` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `product_id` BIGINT UNSIGNED NOT NULL,
    `label` VARCHAR(255) NOT NULL,
    `sort_order` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `product_features_product_id_sort_order_index`(`product_id`, `sort_order`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `products` (
    `id` BIGINT UNSIGNED NOT NULL,
    `name` VARCHAR(255) NULL,
    `title_formatted` VARCHAR(255) NULL,
    `badge` VARCHAR(255) NULL,
    `tag` VARCHAR(255) NULL,
    `description` TEXT NULL,
    `price` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `normal_price` INTEGER UNSIGNED NOT NULL DEFAULT 0,
    `image_url` VARCHAR(255) NULL,
    `lineup_url` VARCHAR(255) NULL,
    `material` VARCHAR(255) NULL,
    `capacity` VARCHAR(255) NULL,
    `charger` VARCHAR(255) NULL,
    `lead_time` VARCHAR(255) NULL,
    `data` JSON NOT NULL,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `reviews` (
    `id` VARCHAR(255) NOT NULL,
    `order_id` VARCHAR(255) NULL,
    `product_id` BIGINT UNSIGNED NULL,
    `user_name` VARCHAR(255) NULL,
    `product_name` VARCHAR(255) NULL,
    `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
    `reviewed_at` DATE NULL,
    `comment` TEXT NULL,
    `photo_url` VARCHAR(255) NULL,
    `verified_buyer` BOOLEAN NOT NULL DEFAULT true,
    `data` JSON NOT NULL,
    `created_at` TIMESTAMP(0) NULL,
    `updated_at` TIMESTAMP(0) NULL,

    INDEX `reviews_order_id_index`(`order_id`),
    INDEX `reviews_product_id_index`(`product_id`),
    INDEX `reviews_rating_index`(`rating`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `order_logs` ADD CONSTRAINT `order_logs_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `order_photos` ADD CONSTRAINT `order_photos_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `order_revision_notes` ADD CONSTRAINT `order_revision_notes_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `orders` ADD CONSTRAINT `orders_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `product_colors` ADD CONSTRAINT `product_colors_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `product_features` ADD CONSTRAINT `product_features_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `reviews` ADD CONSTRAINT `reviews_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;
