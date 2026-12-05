import "server-only";

import crypto from "node:crypto";

import type {
  MidtransNotification,
  MidtransStatusResponse,
  SnapTransactionResponse,
} from "@/types/midtrans";

const isProduction =
  process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";
const snapBaseUrl = isProduction
  ? "https://app.midtrans.com"
  : "https://app.sandbox.midtrans.com";
const apiBaseUrl = isProduction
  ? "https://api.midtrans.com"
  : "https://api.sandbox.midtrans.com";

export class MidtransApiError extends Error {
  constructor(
    public readonly statusCode: string,
    message: string,
  ) {
    super(message);
    this.name = "MidtransApiError";
  }
}

export function isMidtransServerConfigured(): boolean {
  return Boolean(process.env.MIDTRANS_SERVER_KEY);
}

export function isMidtransFullyConfigured(): boolean {
  return Boolean(
    process.env.MIDTRANS_SERVER_KEY &&
      process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
  );
}

function authHeader(): string {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;

  if (!serverKey) {
    throw new MidtransApiError(
      "503",
      "Midtrans belum dikonfigurasi. Isi MIDTRANS_SERVER_KEY di .env.",
    );
  }

  return `Basic ${Buffer.from(`${serverKey}:`).toString("base64")}`;
}

export async function createSnapTransaction(input: {
  orderId: string;
  total: number;
  customerName: string;
  phone: string;
  productName: string;
}): Promise<SnapTransactionResponse> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const itemName = `Kado ${input.productName}`.slice(0, 50);

  const response = await fetch(`${snapBaseUrl}/snap/v1/transactions`, {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: input.orderId,
        gross_amount: input.total,
      },
      item_details: [
        {
          id: "KAYU-STORY",
          price: input.total,
          quantity: 1,
          name: itemName,
        },
      ],
      customer_details: {
        first_name: input.customerName,
        phone: input.phone,
      },
      callbacks: {
        finish: `${siteUrl}/toko?payment=finish&code=${encodeURIComponent(
          input.orderId,
        )}`,
      },
      expiry: {
        unit: "hours",
        duration: 24,
      },
    }),
    cache: "no-store",
  });

  const data = (await response.json().catch(() => null)) as {
    token?: string;
    redirect_url?: string;
    status_code?: string;
    status_message?: string;
    error_messages?: string[];
  } | null;

  if (!response.ok || !data?.token) {
    throw new MidtransApiError(
      data?.status_code ?? String(response.status),
      data?.status_message ??
        data?.error_messages?.join(", ") ??
        "Gagal membuat transaksi Midtrans.",
    );
  }

  return {
    token: data.token,
    redirect_url: data.redirect_url ?? "",
  };
}

export async function getTransactionStatus(
  orderId: string,
): Promise<MidtransStatusResponse> {
  const response = await fetch(
    `${apiBaseUrl}/v2/${encodeURIComponent(orderId)}/status`,
    {
      headers: {
        Authorization: authHeader(),
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  const data = (await response.json().catch(() => null)) as
    | (MidtransStatusResponse & {
        status_message?: string;
        status_code?: string;
      })
    | null;

  if (!response.ok || !data?.transaction_status) {
    throw new MidtransApiError(
      data?.status_code ?? String(response.status),
      data?.status_message ?? "Gagal mengambil status transaksi Midtrans.",
    );
  }

  return data;
}

export function verifyMidtransSignature(
  payload: MidtransNotification,
): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;

  if (!serverKey || !payload.signature_key) {
    return false;
  }

  const expected = crypto
    .createHash("sha512")
    .update(
      `${payload.order_id}${payload.status_code ?? ""}${
        payload.gross_amount ?? ""
      }${serverKey}`,
    )
    .digest("hex");
  const received = payload.signature_key;

  if (expected.length !== received.length) {
    return false;
  }

  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(received));
}

export function formatMidtransPaymentMethod(
  payload: Pick<
    MidtransNotification,
    "payment_type" | "va_numbers" | "permata_va_number"
  >,
): string {
  const paymentType = payload.payment_type ?? "";

  if (paymentType === "bank_transfer") {
    const bank = payload.va_numbers?.[0]?.bank;

    if (bank) {
      return `VA ${bank.toUpperCase()}`;
    }

    if (payload.permata_va_number) {
      return "VA Permata";
    }

    return "Bank Transfer";
  }

  const labels: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay",
    shopeepay: "ShopeePay",
    credit_card: "Kartu Kredit",
    cstore: "Gerai Retail",
    echannel: "Mandiri Bill",
    akulaku: "Akulaku",
  };

  if (labels[paymentType]) {
    return labels[paymentType];
  }

  return paymentType
    ? paymentType.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Midtrans Snap";
}

export function baseOrderCode(midtransOrderId: string): string | null {
  const match = midtransOrderId.match(/^(KSG-\d+)/);

  return match?.[1] ?? null;
}
