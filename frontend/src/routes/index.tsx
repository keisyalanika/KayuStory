import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { fetchConfig, fetchProducts, fetchReviews } from "@/api/ksg-client";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowToOrderSection } from "@/components/landing/HowToOrderSection";
import { LineupSection } from "@/components/landing/LineupSection";
import { ProductCollectionSection } from "@/components/landing/ProductCollectionSection";
import { ReviewsSection } from "@/components/landing/ReviewsSection";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { TrackOrderSection } from "@/components/landing/TrackOrderSection";
import { VideoDemoSection } from "@/components/landing/VideoDemoSection";
import type { KSGConfig, KSGProduct, KSGReview } from "@/shared/ksg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kayu Story — Every Wood Tells a Story · Studio Kado Kayu Personal" },
      {
        name: "description",
        content:
          "Studio kado foto kayu putar personal: Spinning Box Premium (Kayu Pinus Solid) & Spinning Box Lite. Lampu LED hangat, charger Type-C, dan gratis cetak 16 foto.",
      },
    ],
  }),
  component: HomePage,
});

export function HomePage() {
  const navigate = useNavigate();
  const [trackCode, setTrackCode] = useState("");
  const [productList, setProductList] = useState<KSGProduct[]>([]);
  const [reviews, setReviews] = useState<KSGReview[]>([]);
  const [config, setConfig] = useState<KSGConfig | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([fetchProducts(), fetchReviews(), fetchConfig()])
      .then(([productData, reviewData, configData]) => {
        if (!active) return;
        setProductList(productData);
        setReviews(reviewData);
        setConfig(configData);
      })
      .catch((error) => console.error("Gagal memuat data beranda", error));
    return () => {
      active = false;
    };
  }, []);

  const handleTrackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (trackCode.trim()) {
      navigate({ to: "/toko" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <SiteHeader reviewCount={reviews.length} promoExpiry={config?.promoExpiry ?? ""} />
      <HeroSection reviewCount={reviews.length} />
      <VideoDemoSection />
      <ProductCollectionSection products={productList} promoExpiry={config?.promoExpiry ?? ""} />
      <LineupSection />
      <HowToOrderSection />
      <TrackOrderSection
        trackCode={trackCode}
        setTrackCode={setTrackCode}
        handleTrackSubmit={handleTrackSubmit}
        exampleOrderId={config?.defaultOrderId ?? ""}
      />
      <ReviewsSection reviews={reviews} />
      <SiteFooter studio={config?.studio ?? { city: "", workshop: "", whatsapp: "", hours: "" }} />
    </div>
  );
}
