"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { useAdminToast } from "@/hooks/use-admin-toast";
import { useTRPC } from "@/lib/api/trpc";

export function useAdminOrderActions() {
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
    saveResi: useMutation(
      trpc.admin.saveResi.mutationOptions({
        onSuccess: success("Nomor resi disimpan. Status pesanan menjadi Dikirim."),
        onError: failure,
      }),
    ),
    moveOrder: useMutation(
      trpc.admin.moveOrder.mutationOptions({
        onSuccess: success("Status pesanan diperbarui."),
        onError: failure,
      }),
    ),
  };
}
