import { TRPCError } from "@trpc/server";
import { NextResponse } from "next/server";

import { paymentService } from "@/server/services/payment-service";
import type { MidtransNotification } from "@/types/midtrans";

export const runtime = "nodejs";

function statusForError(error: TRPCError): number {
  switch (error.code) {
    case "UNAUTHORIZED":
      return 401;
    case "NOT_FOUND":
      return 404;
    case "BAD_REQUEST":
      return 400;
    case "PRECONDITION_FAILED":
      return 503;
    default:
      return 500;
  }
}

export async function POST(request: Request) {
  let payload: MidtransNotification;

  try {
    payload = (await request.json()) as MidtransNotification;
  } catch {
    return NextResponse.json(
      { message: "Payload notification tidak valid." },
      { status: 400 },
    );
  }

  try {
    await paymentService.handleNotification(payload);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[midtrans] notification failed:", error);

    if (error instanceof TRPCError) {
      return NextResponse.json(
        { message: error.message },
        { status: statusForError(error) },
      );
    }

    return NextResponse.json(
      { message: "Gagal memproses notification Midtrans." },
      { status: 500 },
    );
  }
}
