import "server-only";

import { createTRPCRouter } from "@/server/api/trpc";
import { adminRouter } from "@/server/api/routers/admin";
import { orderRouter } from "@/server/api/routers/order";
import { paymentRouter } from "@/server/api/routers/payment";
import { shippingRouter } from "@/server/api/routers/shipping";

export const appRouter = createTRPCRouter({
  order: orderRouter,
  payment: paymentRouter,
  admin: adminRouter,
  shipping: shippingRouter,
});

export type AppRouter = typeof appRouter;
