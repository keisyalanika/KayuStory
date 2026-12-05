export const googleOAuthEnabled = Boolean(
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
);

export const adminIdentity = {
  username: (process.env.ADMIN_USERNAME ?? "admin").toLowerCase(),
  name: process.env.ADMIN_NAME ?? "Admin Operasional",
  email: process.env.ADMIN_EMAIL ?? "admin@kayustorygift.com",
} as const;
