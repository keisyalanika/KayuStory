import type { Metadata } from "next";

import { StoreCatalog } from "@/app/(marketing)/toko/_components/store-catalog";
import { productRepository } from "@/server/repositories/product-repository";

export const metadata: Metadata = {
  title: "Katalog Kado Kayu",
  description:
    "Pilih Spinning Box Premium atau Lite. Kado foto kayu putar dengan lampu LED hangat, tanpa login, dan draft pesanan tersimpan otomatis.",
};

export const revalidate = 300;

export default async function TokoPage() {
  const products = await productRepository.findAllWithDetails();

  return <StoreCatalog products={products} />;
}
