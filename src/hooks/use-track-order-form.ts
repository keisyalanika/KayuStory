"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { useTRPC } from "@/lib/api/trpc";
import { trackOrderSchema, type TrackOrderInput } from "@/lib/zod/order";

export function useTrackOrderForm() {
  const trpc = useTRPC();
  const router = useRouter();
  const trackMutation = useMutation(
    trpc.order.track.mutationOptions({
      onSuccess: (data) => {
        if (data) {
          router.push(`/pesanan/${data.id}`);
        }
      },
    }),
  );

  const form = useForm<TrackOrderInput>({
    resolver: zodResolver(trackOrderSchema),
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    trackMutation.mutate(values);
  });

  return {
    form,
    onSubmit,
    trackMutation,
  };
}
