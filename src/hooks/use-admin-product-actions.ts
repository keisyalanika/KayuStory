"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { useAdminToast } from "@/hooks/use-admin-toast";
import { useTRPC } from "@/lib/api/trpc";

export function useAdminProductActions() {
  const trpc = useTRPC();
  const router = useRouter();
  const pushToast = useAdminToast((state) => state.push);

  const success = (message: string) => () => {
    pushToast(message);
    router.refresh();
  };

  const failure = (error: { message?: string }) => {
    pushToast(error.message || "Terjadi kesalahan. Silakan coba lagi.", "error");
  };

  return {
    createProduct: useMutation(
      trpc.admin.createProduct.mutationOptions({
        onSuccess: success("Produk baru berhasil ditambahkan."),
        onError: failure,
      }),
    ),
    updateProduct: useMutation(
      trpc.admin.updateProduct.mutationOptions({
        onSuccess: success("Perubahan produk berhasil disimpan."),
        onError: failure,
      }),
    ),
    deleteProduct: useMutation(
      trpc.admin.deleteProduct.mutationOptions({
        onSuccess: success("Produk berhasil dihapus."),
        onError: failure,
      }),
    ),
  };
}
