"use client";

import { useState } from "react";
import { withPageLink } from "@/lib/school/share";

/**
 * Shares the recipe text (with the video link and the link to this page).
 * Uses the phone's share sheet when there is one, otherwise offers WhatsApp
 * and copy. Everything happens in the browser.
 */
export function ShareRecipeButton({ title, text: recipeText }: { title: string; text: string }) {
  const [fallback, setFallback] = useState(false);
  const [copied, setCopied] = useState(false);

  const text = () => withPageLink(recipeText, window.location.origin + window.location.pathname);

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        // Link kept inside the text: some apps drop the text when a separate url is passed.
        await navigator.share({ title, text: text() });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    setFallback((f) => !f);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: nothing else to do.
    }
  };

  const pill = "flex items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-bold text-ink";

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={share}
        className="flex h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-brand bg-card font-extrabold text-brand"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Condividi ricetta e video
      </button>
      {fallback && (
        <div className="grid grid-cols-2 gap-2">
          <a href={`https://wa.me/?text=${encodeURIComponent(text())}`} target="_blank" rel="noopener noreferrer" className={pill}>
            WhatsApp
          </a>
          <button type="button" onClick={copy} className={pill}>
            {copied ? "Copiata!" : "Copia testo"}
          </button>
        </div>
      )}
    </div>
  );
}
