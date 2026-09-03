"use client";

import { useCallback, useState } from "react";
import { mapGeolocationErrorCode, type GeolocationStatus } from "../lib/geo/geolocation-state.ts";

const TIMEOUT_MS = 10_000;

/**
 * Převzato z KdeJeMetro.cz (hooks/useGeolocation.ts) — tenký wrapper nad
 * navigator.geolocation, beze změny. Poloha se nikam neodesílá ani
 * neloguje, jen se drží v React stavu (zadání bod 19 — žádný analytics
 * tracking polohy).
 */
export function useGeolocation() {
  const [status, setStatus] = useState<GeolocationStatus>({ kind: "idle" });

  const locate = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus({ kind: "unsupported" });
      return;
    }

    setStatus({ kind: "locating" });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setStatus({
          kind: "success",
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          accuracyMeters: position.coords.accuracy,
        });
      },
      (error) => {
        setStatus({ kind: mapGeolocationErrorCode(error.code) });
      },
      { enableHighAccuracy: true, timeout: TIMEOUT_MS, maximumAge: 0 }
    );
  }, []);

  const reset = useCallback(() => setStatus({ kind: "idle" }), []);

  return { status, locate, reset };
}
