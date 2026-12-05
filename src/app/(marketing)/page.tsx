import { HeroSection } from "@/app/(marketing)/_components/hero-section";
import { HowToOrderSection } from "@/app/(marketing)/_components/how-to-order-section";
import { LineupSection } from "@/app/(marketing)/_components/lineup-section";
import { ProductCollectionSection } from "@/app/(marketing)/_components/product-collection-section";
import { ReviewsSection } from "@/app/(marketing)/_components/reviews-section";
import { TrackOrderSection } from "@/app/(marketing)/_components/track-order-section";
import { VideoDemoSection } from "@/app/(marketing)/_components/video-demo-section";
import { catalogService } from "@/server/services/catalog-service";

export const revalidate = 300;

export default async function HomePage() {
  const { products, reviews, defaultOrderId } =
    await catalogService.getLandingData();

  return (
    <>
      <HeroSection />
      <VideoDemoSection />
      <ProductCollectionSection products={products} />
      <LineupSection />
      <HowToOrderSection />
      <TrackOrderSection defaultOrderId={defaultOrderId} />
      <ReviewsSection reviews={reviews} />
    </>
  );
}
