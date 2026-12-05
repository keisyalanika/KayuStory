import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StoreOrderClient } from "@/app/(marketing)/toko/_components/store-order-client";
import { productRepository } from "@/server/repositories/product-repository";

export const metadata: Metadata = {
  title: "Pesan Kado",
};

type OrderPageProps = {
  params: Promise<{ productId: string }>;
};

export default async function TokoOrderPage({ params }: OrderPageProps) {
  const { productId } = await params;
  const id = Number(productId);

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  const product = await productRepository.findById(id);

  if (!product) {
    notFound();
  }

  return <StoreOrderClient product={product} />;
}
