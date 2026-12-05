import type { Metadata } from "next";

import { ProductManager } from "@/app/admin/_components/products/product-manager";
import { adminProductService } from "@/server/services/admin-product-service";

export const metadata: Metadata = {
  title: "Manajemen Produk",
};

export default async function AdminProductsPage() {
  const products = await adminProductService.getProducts();

  return <ProductManager products={products} />;
}
