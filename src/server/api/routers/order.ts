import "server-only";

import {
  checkoutSchema,
  confirmPaymentSchema,
  deleteOrderSchema,
  orderHistoryQuerySchema,
} from "@/lib/zod/checkout";
import { trackOrderSchema } from "@/lib/zod/order";
import { orderCheckoutService } from "@/server/services/order-checkout-service";
import { orderService } from "@/server/services/order-service";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const orderRouter = createTRPCRouter({
  track: publicProcedure
    .input(trackOrderSchema)
    .mutation(async ({ input }) => orderService.track(input.code)),

  create: publicProcedure
    .input(checkoutSchema)
    .mutation(async ({ input }) => orderCheckoutService.create(input)),

  history: publicProcedure
    .input(orderHistoryQuerySchema)
    .query(async ({ input }) => orderCheckoutService.history(input.codes)),

  confirmPayment: publicProcedure
    .input(confirmPaymentSchema)
    .mutation(async ({ input }) =>
      orderCheckoutService.confirmPayment(input.code, input.phone),
    ),

  deleteOrder: publicProcedure
    .input(deleteOrderSchema)
    .mutation(async ({ input }) =>
      orderCheckoutService.deleteOrder(input.code, input.phone),
    ),
});
