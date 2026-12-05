export const midtransPaymentMethod = "Midtrans Snap";

export const midtransPublicConfig = {
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY ?? "",
  isProduction: process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true",
} as const;

export const midtransClientEnabled = Boolean(midtransPublicConfig.clientKey);

export function getSnapScriptUrl(): string {
  return midtransPublicConfig.isProduction
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";
}
