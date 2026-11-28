"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

/**
 * Live camera preview that reports the first barcode it reads.
 * The decoder is loaded only when the camera starts, to keep other pages light.
 */
export function BarcodeScanner({ onCode, onError }: { onCode: (code: string) => void; onError: (message: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const reportCode = useEffectEvent(onCode);
  const reportError = useEffectEvent(onError);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let cancelled = false;

    (async () => {
      try {
        const [{ BrowserMultiFormatReader }, { BarcodeFormat, DecodeHintType }] = await Promise.all([
          import("@zxing/browser"),
          import("@zxing/library"),
        ]);
        if (cancelled || !videoRef.current) return;
        // Only the barcodes printed on food packaging: faster, fewer false reads.
        const hints = new Map([
          [
            DecodeHintType.POSSIBLE_FORMATS,
            [BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E],
          ],
        ]);
        const reader = new BrowserMultiFormatReader(hints);
        const controls = await reader.decodeFromConstraints(
          { video: { facingMode: { ideal: "environment" } }, audio: false },
          videoRef.current,
          (result) => {
            if (result && !cancelled) {
              cancelled = true;
              controls.stop();
              navigator.vibrate?.(80);
              reportCode(result.getText());
            }
          },
        );
        if (cancelled) controls.stop();
        else {
          stop = () => controls.stop();
          setReady(true);
        }
      } catch (e) {
        if (cancelled) return;
        const denied = e instanceof DOMException && e.name === "NotAllowedError";
        reportError(
          denied
            ? "Non ho il permesso di usare la fotocamera. Consentilo dalle impostazioni del browser."
            : "Non riesco ad avviare la fotocamera su questo dispositivo.",
        );
      }
    })();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink">
      <video ref={videoRef} className="size-full object-cover" muted playsInline aria-label="Anteprima fotocamera" />
      <div aria-hidden="true" className="absolute inset-x-8 top-1/2 h-28 -translate-y-1/2 rounded-xl border-2 border-white/90" />
      <p className="absolute inset-x-0 bottom-3 text-center text-sm font-semibold text-white">
        {ready ? "Inquadra il codice a barre nel riquadro" : "Avvio la fotocamera…"}
      </p>
    </div>
  );
}
