"use client";

import { useCallback, useEffect } from "react";

import { getSnapScriptUrl, midtransPublicConfig } from "@/lib/config/payment";
import type { SnapCallbacks } from "@/types/midtrans";

const scriptId = "midtrans-snap-script";

export function useMidtransSnap() {
  const enabled = Boolean(midtransPublicConfig.clientKey);

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || window.snap) {
      return;
    }

    if (document.getElementById(scriptId)) {
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = getSnapScriptUrl();
    script.async = true;
    script.setAttribute("data-client-key", midtransPublicConfig.clientKey);
    document.body.appendChild(script);
  }, [enabled]);

  const openSnap = useCallback(
    (token: string, callbacks?: SnapCallbacks) => {
      if (!window.snap) {
        callbacks?.onError?.({
          order_id: "",
          transaction_status: "error",
        });

        return;
      }

      window.snap.pay(token, callbacks);
    },
    [],
  );

  return {
    enabled,
    isProduction: midtransPublicConfig.isProduction,
    openSnap,
  };
}
