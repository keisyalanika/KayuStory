import "server-only";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { shippingRateService } from "@/server/services/shipping-rate-service";

export const shippingRouter = createTRPCRouter({
  rates: publicProcedure.query(() => shippingRateService.list()),
});
