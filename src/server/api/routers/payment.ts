import "server-only";

import { confirmPaymentSchema } from "@/lib/zod/checkout";
import { paymentService } from "@/server/services/payment-service";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const paymentRouter = createTRPCRouter({
  createSnap: publicProcedure
    .input(confirmPaymentSchema)
    .mutation(async ({ input }) =>
      paymentService.createSnap(input.code, input.phone),
    ),

  syncStatus: publicProcedure
    .input(confirmPaymentSchema)
    .mutation(async ({ input }) =>
      paymentService.syncStatus(input.code, input.phone),
    ),
});
