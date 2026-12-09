import "dotenv/config";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { PrismaPg } from "@prisma/adapter-pg";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";
import { shippingZones } from "../src/lib/config/shipping";

type SeedColor = {
  id?: string;
  name?: string;
  label?: string;
  hex?: string;
  borderHex?: string;
  tone?: string;
  desc?: string;
  img?: string;
};

type SeedProduct = {
  id: number;
  name?: string;
  titleFormatted?: string;
  badge?: string;
  tag?: string;
  desc?: string;
  price?: number;
  normalPrice?: number;
  imageUrl?: string;
  lineupUrl?: string;
  material?: string;
  capacity?: string;
  charger?: string;
  leadTime?: string;
  features?: string[];
  colors?: SeedColor[];
};

type SeedOrderLog = {
  time?: string;
  lane?: string;
  message?: string;
};

type SeedOrder = {
  id: string;
  name?: string;
  phone?: string;
  address?: string;
  street?: string;
  benchmark?: string;
  subdistrict?: string;
  district?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  courierNote?: string;
  product?: string;
  variantColor?: string;
  moment?: string;
  customText?: string;
  productionSpeed?: string;
  productionSpeedCost?: number;
  grafirOption?: string;
  grafirCost?: number;
  card?: boolean;
  cardMsg?: string;
  price?: number;
  ongkir?: number;
  courier?: string;
  total?: number;
  status?: string;
  date?: string;
  photoUrl?: string;
  photos?: string[];
  paymentMethod?: string;
  driveFolder?: string;
  sheetRow?: number;
  revisionNotes?: string[];
  logs?: SeedOrderLog[];
};

type SeedReview = {
  id: string;
  orderId?: string;
  userName?: string;
  productName?: string;
  rating?: number;
  date?: string;
  comment?: string;
  photoUrl?: string;
  verifiedBuyer?: boolean;
};

const months: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  mei: 4,
  may: 4,
  jun: 5,
  jul: 6,
  agu: 7,
  aug: 7,
  sep: 8,
  okt: 9,
  oct: 9,
  nov: 10,
  des: 11,
  dec: 11,
};

function readJson<T>(file: string): T[] {
  const path = resolve(process.cwd(), "prisma", "seed-data", file);
  const parsed = JSON.parse(readFileSync(path, "utf8")) as unknown;

  return Array.isArray(parsed) ? (parsed as T[]) : [];
}

function parseDate(value?: string | null): Date | null {
  if (!value) {
    return null;
  }

  const match = value
    .trim()
    .match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);

  if (!match) {
    const fallback = new Date(value);

    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }

  const month = months[match[2].slice(0, 3).toLowerCase()];

  if (month === undefined) {
    return null;
  }

  return new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
}

function parseLogDate(value: string | undefined, fallback: Date | null): Date {
  if (!value) {
    return fallback ?? new Date();
  }

  const match = value
    .trim()
    .match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{1,2}):(\d{2})$/);

  if (!match) {
    return fallback ?? new Date();
  }

  const month = months[match[2].slice(0, 3).toLowerCase()] ?? 0;
  const year = fallback?.getUTCFullYear() ?? new Date().getUTCFullYear();

  return new Date(
    Date.UTC(
      year,
      month,
      Number(match[1]),
      Number(match[3]),
      Number(match[4]),
    ),
  );
}

function toJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set.");
}

const adapter = new PrismaPg({ connectionString: databaseUrl });

const prisma = new PrismaClient({ adapter });

async function main() {
  const products = readJson<SeedProduct>("products.json");
  const orders = readJson<SeedOrder>("orders.json");
  const reviews = readJson<SeedReview>("reviews.json");
  const now = new Date();

  await prisma.order_revision_notes.deleteMany();
  await prisma.order_photos.deleteMany();
  await prisma.order_logs.deleteMany();
  await prisma.reviews.deleteMany();
  await prisma.orders.deleteMany();
  await prisma.product_colors.deleteMany();
  await prisma.product_features.deleteMany();
  await prisma.products.deleteMany();

  const productIdsByName = new Map<string, bigint>();

  for (const product of products) {
    const productId = BigInt(product.id);

    if (product.name) {
      productIdsByName.set(product.name, productId);
    }

    await prisma.products.create({
      data: {
        id: productId,
        name: product.name ?? "",
        title_formatted: product.titleFormatted ?? null,
        badge: product.badge ?? null,
        tag: product.tag ?? null,
        description: product.desc ?? null,
        price: Number(product.price ?? 0),
        normal_price: Number(product.normalPrice ?? 0),
        image_url: product.imageUrl ?? null,
        lineup_url: product.lineupUrl ?? null,
        material: product.material ?? null,
        capacity: product.capacity ?? null,
        charger: product.charger ?? null,
        lead_time: product.leadTime ?? null,
        data: toJson(product),
        created_at: now,
        updated_at: now,
        product_features: {
          create: (product.features ?? []).map((label, index) => ({
            label: String(label),
            sort_order: index,
          })),
        },
        product_colors: {
          create: (product.colors ?? []).map((color, index) => ({
            code: String(color.id ?? color.name ?? `color-${index}`),
            name: String(color.name ?? color.id ?? `color-${index}`),
            label: color.label ?? null,
            hex: String(color.hex ?? "#7A593B"),
            border_hex: color.borderHex ?? null,
            tone: color.tone ?? null,
            description: color.desc ?? null,
            image_url: color.img ?? null,
            sort_order: index,
          })),
        },
      },
    });
  }

  for (const order of orders) {
    const orderedAt = parseDate(order.date);
    const productId = order.product
      ? productIdsByName.get(order.product) ?? null
      : null;

    await prisma.orders.create({
      data: {
        id: order.id,
        product_id: productId,
        customer_name: order.name ?? "",
        phone: order.phone ?? null,
        address: order.address ?? null,
        street: order.street ?? null,
        benchmark: order.benchmark ?? null,
        province: order.province ?? null,
        city: order.city ?? null,
        district: order.district ?? null,
        subdistrict: order.subdistrict ?? null,
        postal_code: order.postalCode ?? null,
        courier_note: order.courierNote ?? null,
        product_name: order.product ?? null,
        variant_color: order.variantColor ?? null,
        moment: order.moment ?? null,
        custom_text: order.customText ?? null,
        production_speed: order.productionSpeed ?? null,
        production_speed_cost: Number(order.productionSpeedCost ?? 0),
        grafir_option: order.grafirOption ?? null,
        grafir_cost: Number(order.grafirCost ?? 0),
        has_card: Boolean(order.card),
        card_message: order.cardMsg ?? null,
        price: Number(order.price ?? 0),
        ongkir: Number(order.ongkir ?? 0),
        courier: order.courier ?? null,
        total: Number(order.total ?? 0),
        status: order.status ?? null,
        ordered_at: orderedAt,
        photo_url: order.photoUrl ?? null,
        draft_url: null,
        payment_method: order.paymentMethod ?? null,
        drive_folder: order.driveFolder ?? null,
        sheet_row:
          order.sheetRow === undefined ? null : Number(order.sheetRow),
        has_reviewed: false,
        resi: null,
        data: toJson(order),
        created_at: now,
        updated_at: now,
        order_logs: {
          create: (order.logs ?? []).map((log) => ({
            lane: log.lane ?? "Sistem Website",
            message: log.message ?? "",
            logged_at: parseLogDate(log.time, orderedAt),
          })),
        },
        order_photos: {
          create: (order.photos ?? []).map((path, index) => ({
            path: String(path),
            sort_order: index,
          })),
        },
        order_revision_notes: {
          create: (order.revisionNotes ?? []).map((note) => ({
            note: String(note),
          })),
        },
      },
    });
  }

  for (const review of reviews) {
    await prisma.reviews.create({
      data: {
        id: review.id,
        order_id: review.orderId ?? null,
        product_id: review.productName
          ? productIdsByName.get(review.productName) ?? null
          : null,
        user_name: review.userName ?? null,
        product_name: review.productName ?? null,
        rating: Number(review.rating ?? 5),
        reviewed_at: parseDate(review.date),
        comment: review.comment ?? null,
        photo_url: review.photoUrl ?? null,
        verified_buyer: Boolean(review.verifiedBuyer ?? true),
        data: toJson(review),
        created_at: now,
        updated_at: now,
      },
    });
  }

  for (const zone of shippingZones) {
    await prisma.shipping_zones.upsert({
      where: { id: zone.id },
      update: {},
      create: {
        id: zone.id,
        label: zone.label,
        min_cost: zone.defaultRate.minCost,
        max_cost: zone.defaultRate.maxCost,
        sort_order: zone.sortOrder,
      },
    });
  }

  console.log(
    `Seeded ${products.length} products, ${orders.length} orders, ${reviews.length} reviews.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
