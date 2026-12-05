import "server-only";

import { createTRPCRouter } from "@/server/api/trpc";
import { adminRouter } from "@/server/api/routers/admin";
import { orderRouter } from "@/server/api/routers/order";
import { paymentRouter } from "@/server/api/routers/payment";

export const appRouter = createTRPCRouter({
  order: orderRouter,
  payment: paymentRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
