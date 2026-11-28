"use client";

import { useState, type FormEvent } from "react";
import { AddItemForm } from "@/app/(app)/frigo/aggiungi/add-item-form";
import { CameraIcon } from "@/components/icons";
import { isBarcode, lookupBarcode, type FoundProduct } from "@/lib/food-lookup";
import { BarcodeScanner } from "./barcode-scanner";
import { FridgePhoto } from "./fridge-photo";

type State =
  | { step: "idle"; error?: string }
  | { step: "scanning" }
  | { step: "looking"; code: string }
  | { step: "found"; product: FoundProduct }
  | { step: "unknown"; code: string };

export default function ScansionaPage() {
  const [mode, setMode] = useState<"foto" | "codice">("foto");
  const [state, setState] = useState<State>({ step: "idle" });

  async function handleCode(raw: string) {
    const code = raw.trim();
    if (!isBarcode(code)) {
      setState({ step: "idle", error: `"${code}" non sembra un codice a barre di un prodotto.` });
      return;
    }
    setState({ step: "looking", code });
    try {
      const product = await lookupBarcode(code);
      setState(product ? { step: "found", product } : { step: "unknown", code });
    } catch {
      setState({ step: "idle", error: "Non riesco a contattare il database dei prodotti. Controlla la connessione e riprova." });
    }
  }

  function onManual(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleCode(String(new FormData(event.currentTarget).get("code") ?? ""));
  }

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="font-display text-[32px] font-bold">Scansiona</h1>
        <p className="text-sm text-muted">
          {mode === "foto"
            ? "Una foto del frigo e riconosco tutti i prodotti in un colpo solo."
            : "Inquadra il codice a barre della confezione: trovo il prodotto e stimo la scadenza."}
        </p>
      </header>

      <div role="tablist" aria-label="Modo di scansione" className="flex gap-1.5 rounded-full bg-line-soft p-1">
        {(
          [
            ["foto", "Foto del frigo"],
            ["codice", "Codice a barre"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={mode === value}
            onClick={() => {
              setMode(value);
              setState({ step: "idle" });
            }}
            className={`h-9 flex-1 rounded-full text-sm ${mode === value ? "bg-card font-extrabold text-ink" : "font-semibold text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "foto" && <FridgePhoto />}

      {mode === "codice" && state.step === "idle" && (
        <>
          {state.error && (
            <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
              {state.error}
            </p>
          )}
          <button
            type="button"
            onClick={() => setState({ step: "scanning" })}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-brand text-lg font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]"
          >
            <CameraIcon size={22} /> Leggi il codice a barre
          </button>
          <ManualEntry onSubmit={onManual} />
        </>
      )}

      {mode === "codice" && state.step === "scanning" && (
        <>
          <BarcodeScanner onCode={handleCode} onError={(error) => setState({ step: "idle", error })} />
          <button
            type="button"
            onClick={() => setState({ step: "idle" })}
            className="h-12 rounded-full border-[1.5px] border-ink font-extrabold"
          >
            Annulla
          </button>
        </>
      )}

      {mode === "codice" && state.step === "looking" && (
        <p role="status" className="rounded-md border border-line bg-card p-5 text-center">
          Cerco il prodotto <span className="font-bold">{state.code}</span>…
        </p>
      )}

      {mode === "codice" && state.step === "found" && (
        <>
          <div role="status" className="rounded-xl bg-basil-soft px-4 py-3 text-sm text-basil-dark">
            <span className="font-extrabold">Trovato!</span> {state.product.brand ? `${state.product.brand} · ` : ""}
            codice {state.product.barcode}. Controlla e salva.
          </div>
          <AddItemForm
            key={state.product.barcode}
            defaults={{ name: state.product.name, category: state.product.category, quantity: state.product.quantity }}
          />
          <ScanAgain onClick={() => setState({ step: "scanning" })} />
        </>
      )}

      {mode === "codice" && state.step === "unknown" && (
        <>
          <div role="status" className="rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn">
            Non conosco il codice <span className="font-bold">{state.code}</span>. Scrivi tu il nome del prodotto.
          </div>
          <AddItemForm key={state.code} />
          <ScanAgain onClick={() => setState({ step: "scanning" })} />
        </>
      )}
    </div>
  );
}

function ManualEntry({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-1.5">
      <label htmlFor="code" className="text-sm font-bold">
        Oppure scrivi i numeri sotto il codice
      </label>
      <div className="flex gap-2">
        <input
          id="code"
          name="code"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={14}
          placeholder="Es. 8001234567890"
          className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-card px-3 text-base"
        />
        <button type="submit" className="h-12 rounded-xl bg-ink px-4 font-extrabold text-ground">
          Cerca
        </button>
      </div>
    </form>
  );
}

function ScanAgain({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="h-11 text-sm font-bold text-brand underline">
      Scansiona un altro prodotto
    </button>
  );
}
