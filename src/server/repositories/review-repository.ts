import "server-only";

import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import type { Review } from "@/types/review";

export class ReviewRepository {
  async findLatest(limit = 4): Promise<Review[]> {
    const rows = await prisma.reviews.findMany({
      orderBy: [{ reviewed_at: "desc" }, { created_at: "desc" }],
      take: limit,
    });

    return rows.map((row) => ({
      id: row.id,
      orderId: row.order_id,
      userName: row.user_name ?? "Pelanggan Kayu Story",
      productName: row.product_name ?? "",
      rating: row.rating,
      date: formatDate(row.reviewed_at),
      comment: row.comment ?? "",
      photoUrl: row.photo_url,
      verifiedBuyer: row.verified_buyer,
    }));
  }
}

export const reviewRepository = new ReviewRepository();
