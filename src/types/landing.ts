import type { Product } from "@/types/product";
import type { Review } from "@/types/review";
import type { InstagramPreview } from "@/types/site";

export type LandingData = {
  products: Product[];
  reviews: Review[];
  defaultOrderId: string;
  instagram: InstagramPreview;
};
