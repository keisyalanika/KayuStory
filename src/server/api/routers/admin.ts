import "server-only";

import { moveOrderSchema, saveResiSchema } from "@/lib/zod/admin";
import {
  productCreateSchema,
  productDeleteSchema,
  productUpdateSchema,
} from "@/lib/zod/product";
import { shippingRatesUpdateSchema } from "@/lib/zod/shipping";
import { adminProductService } from "@/server/services/admin-product-service";
import { orderWorkflowService } from "@/server/services/order-workflow-service";
import { shippingRateService } from "@/server/services/shipping-rate-service";
import {
  adminProcedure,
  createTRPCRouter,
} from "@/server/api/trpc";

export const adminRouter = createTRPCRouter({
  saveResi: adminProcedure
    .input(saveResiSchema)
    .mutation(async ({ input }) =>
      orderWorkflowService.saveResi(input.orderId, input.resi),
    ),

  moveOrder: adminProcedure
    .input(moveOrderSchema)
    .mutation(async ({ input }) =>
      orderWorkflowService.moveToKanbanColumn(
        input.orderId,
        input.targetColumn,
        input.previewVideoUrl,
      ),
    ),

  createProduct: adminProcedure
    .input(productCreateSchema)
    .mutation(async ({ input }) => adminProductService.createProduct(input)),

  updateProduct: adminProcedure
    .input(productUpdateSchema)
    .mutation(async ({ input }) => adminProductService.updateProduct(input)),

  deleteProduct: adminProcedure
    .input(productDeleteSchema)
    .mutation(async ({ input }) => adminProductService.deleteProduct(input.id)),

  shippingRates: adminProcedure.query(() => shippingRateService.list()),

  updateShippingRates: adminProcedure
    .input(shippingRatesUpdateSchema)
    .mutation(async ({ input }) => shippingRateService.update(input.rates)),
});
