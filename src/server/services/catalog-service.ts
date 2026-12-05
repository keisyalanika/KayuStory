import "server-only";

import { siteConfig } from "@/lib/config/site";
import { productRepository } from "@/server/repositories/product-repository";
import { reviewRepository } from "@/server/repositories/review-repository";
import type { LandingData } from "@/types/landing";

export class CatalogService {
  async getLandingData(): Promise<LandingData> {
    const [products, reviews] = await Promise.all([
      productRepository.findAllWithDetails(),
      reviewRepository.findLatest(4),
    ]);

    return {
      products,
      reviews,
      defaultOrderId: siteConfig.defaultOrderId,
      instagram: siteConfig.instagram,
    };
  }
}

export const catalogService = new CatalogService();
