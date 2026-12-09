import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set.`);
  }

  return value;
}

function normalizePasswordHash(value: string): string {
  const hash = value.trim().replace(/\\\$/g, "$");

  if (!/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(hash)) {
    throw new Error(
      "ADMIN_PASSWORD_HASH tidak valid. Gunakan hash bcrypt 60 karakter tanpa tanda kutip/backslash, contoh: $2b$10$...",
    );
  }

  return hash;
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

async function main() {
  const username = requiredEnv("ADMIN_USERNAME").trim().toLowerCase();
  const email = process.env.ADMIN_EMAIL?.trim() || null;
  const name = process.env.ADMIN_NAME?.trim() || "Admin Operasional";
  const passwordHash = normalizePasswordHash(
    requiredEnv("ADMIN_PASSWORD_HASH"),
  );

  const existing = await prisma.users.findUnique({ where: { username } });

  if (existing) {
    console.log(
      `Admin "${username}" sudah ada. Password tidak diubah. ` +
        "Untuk reset password, update kolom password_hash secara manual.",
    );
    return;
  }

  const created = await prisma.users.create({
    data: {
      username,
      email,
      name,
      password_hash: passwordHash,
      role: "admin",
    },
  });

  console.log(`Admin "${created.username}" berhasil dibuat.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
