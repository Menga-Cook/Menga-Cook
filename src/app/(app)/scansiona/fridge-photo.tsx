"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CameraIcon } from "@/components/icons";
import { clearAiSettings, looksLikeApiKey, PROVIDERS, saveAiSettings, useAiSettings, type AiProvider } from "@/lib/ai-key";
import { recognizeFridge, VisionError, type DetectedItem } from "@/lib/fridge-vision";
import { addDays, CATEGORIES, CATEGORY_LABELS, isCategory, todayIso, type Category } from "@/lib/pantry";
import { addPantryItem } from "@/lib/pantry-store";
import { preparePhoto } from "@/lib/photo";

interface Row extends DetectedItem {
  keep: boolean;
}

type State =
  | { step: "idle"; error?: string }
  | { step: "analyzing"; previewUrl: string }
  | { step: "review"; previewUrl: string; rows: Row[] };

export function FridgePhoto() {
  const settings = useAiSettings();
  const router = useRouter();
  const cameraInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [state, setState] = useState<State>({ step: "idle" });

  useEffect(() => () => abort.current?.abort(), []);

  if (settings === undefined) return null;
  if (!settings) return <ApiKeyForm />;

  async function onFile(file: File | undefined) {
    if (!file || !settings) return;
    let prepared;
    try {
      prepared = await preparePhoto(file);
    } catch {
      setState({ step: "idle", error: "Non riesco a leggere questa foto. Prova con un'altra." });
      return;
    }
    setState({ step: "analyzing", previewUrl: prepared.previewUrl });
    const controller = new AbortController();
    abort.current = controller;
    let timedOut = false;
    const limit = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 100_000);
    try {
      const items = await recognizeFridge(settings, prepared.photo, controller.signal);
      setState({ step: "review", previewUrl: prepared.previewUrl, rows: items.map((i) => ({ ...i, keep: true })) });
    } catch (error) {
      if (timedOut) {
        setState({ step: "idle", error: "L'AI ci sta mettendo troppo. Riprova, magari fotografando un ripiano alla volta." });
        return;
      }
      if (controller.signal.aborted) return; // cancelled by the person: the idle screen is already showing
      setState({
        step: "idle",
        error: error instanceof VisionError ? error.message : "Qualcosa è andato storto. Riprova.",
      });
    } finally {
      clearTimeout(limit);
    }
  }

  function update(index: number, patch: Partial<Row>) {
    if (state.step !== "review") return;
    setState({ ...state, rows: state.rows.map((row, i) => (i === index ? { ...row, ...patch } : row)) });
  }

  function saveAll() {
    if (state.step !== "review") return;
    const today = todayIso();
    for (const row of state.rows) {
      if (!row.keep || !row.name.trim()) continue;
      addPantryItem({
        name: row.name.trim(),
        category: row.category,
        location: row.location,
        quantity: row.quantity,
        expires_on: row.days_left === null ? null : addDays(today, row.days_left),
      });
    }
    router.push("/frigo");
  }

  const pickers = (
    <>
      <input
        ref={cameraInput}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          onFile(event.currentTarget.files?.[0]);
          event.currentTarget.value = "";
        }}
      />
      <input
        ref={galleryInput}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          onFile(event.currentTarget.files?.[0]);
          event.currentTarget.value = "";
        }}
      />
    </>
  );

  if (state.step === "analyzing") {
    return (
      <div className="flex flex-col gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
        <img src={state.previewUrl} alt="La foto scattata" className="max-h-64 w-full rounded-xl object-cover opacity-70" />
        <Waiting />
        <button
          type="button"
          onClick={() => {
            abort.current?.abort();
            setState({ step: "idle" });
          }}
          className="h-12 rounded-full border-[1.5px] border-ink font-extrabold"
        >
          Annulla
        </button>
      </div>
    );
  }

  if (state.step === "review") {
    const chosen = state.rows.filter((r) => r.keep).length;
    return (
      <div className="flex flex-col gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
        <img src={state.previewUrl} alt="La foto scattata" className="max-h-40 w-full rounded-xl object-cover" />
        <div role="status" className="rounded-xl bg-basil-soft px-4 py-3 text-sm text-basil-dark">
          <span className="font-extrabold">Ho trovato {state.rows.length} prodotti.</span> Togli la spunta a quelli sbagliati e
          correggi i nomi se serve.
        </div>
        <ul className="flex flex-col divide-y divide-dashed divide-line rounded-md border border-line bg-card px-3">
          {state.rows.map((row, index) => (
            <li key={index} className="flex items-center gap-2 py-2.5">
              <input
                type="checkbox"
                checked={row.keep}
                onChange={(e) => update(index, { keep: e.currentTarget.checked })}
                aria-label={`Aggiungi ${row.name}`}
                className="size-5 accent-brand"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <input
                  value={row.name}
                  onChange={(e) => update(index, { name: e.currentTarget.value })}
                  aria-label="Nome"
                  maxLength={80}
                  className="h-9 rounded-lg border border-transparent bg-transparent px-1 font-bold focus:border-line"
                />
                <div className="flex items-center gap-2 px-1 text-xs text-muted">
                  <select
                    value={row.category}
                    aria-label="Categoria"
                    onChange={(e) => {
                      const value = e.currentTarget.value;
                      if (isCategory(value)) update(index, { category: value as Category });
                    }}
                    className="rounded-md border border-line bg-ground px-1 py-0.5"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_LABELS[c]}
                      </option>
                    ))}
                  </select>
                  {row.name.trim().endsWith("?") && (
                    <span className="rounded-full bg-warn-soft px-2 py-0.5 font-extrabold text-warn">da controllare</span>
                  )}
                  {row.quantity && <span>{row.quantity}</span>}
                  {row.days_left !== null && <span>· da usare entro {row.days_left} gg</span>}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={chosen === 0}
          onClick={saveAll}
          className="flex h-14 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)] disabled:opacity-50"
        >
          Aggiungi {chosen} {chosen === 1 ? "prodotto" : "prodotti"} alla dispensa
        </button>
        <button type="button" onClick={() => cameraInput.current?.click()} className="h-11 text-sm font-bold text-brand underline">
          Scatta un&apos;altra foto
        </button>
        {pickers}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {state.error && (
        <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
          {state.error}
        </p>
      )}
      <button
        type="button"
        onClick={() => cameraInput.current?.click()}
        className="flex h-14 items-center justify-center gap-2 rounded-full bg-brand text-lg font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      >
        <CameraIcon size={22} /> Scatta la foto
      </button>
      <button
        type="button"
        onClick={() => galleryInput.current?.click()}
        className="h-12 rounded-full border-[1.5px] border-ink font-extrabold"
      >
        Scegli dalla galleria
      </button>
      <p className="text-xs text-muted">
        Apri il frigo e scatta una foto ben illuminata: riconosco tutti i prodotti e stimo le scadenze.{" "}
        Uso {PROVIDERS[settings.provider].label}.{" "}
        <button type="button" onClick={clearAiSettings} className="font-bold underline">
          Cambia AI o chiave
        </button>
      </p>
      {pickers}
    </div>
  );
}

function Waiting() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p role="status" className="rounded-md border border-line bg-card p-4 text-center text-sm">
      Guardo cosa c&apos;è nel frigo… <span className="font-bold tabular-nums">{seconds} s</span>
      <br />
      <span className="text-muted">Di solito bastano pochi secondi. Se ci vuole troppo, ti avviso io.</span>
    </p>
  );
}

function ApiKeyForm() {
  const [provider, setProvider] = useState<AiProvider>("gemini");
  const [error, setError] = useState<string | null>(null);
  const info = PROVIDERS[provider];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("key") ?? "");
    if (!looksLikeApiKey(provider, value)) return setError("Questa chiave non sembra giusta. Copiala di nuovo, tutta intera.");
    saveAiSettings({ provider, key: value });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-md border border-line bg-card p-4 shadow-[0_2px_0_var(--color-line)]">
      <span className="text-[11px] font-extrabold tracking-[0.2em] text-basil uppercase">Attiva il riconoscimento AI</span>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-bold">Quale AI vuoi usare?</legend>
        {(Object.keys(PROVIDERS) as AiProvider[]).map((p) => (
          <label key={p} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="provider"
              value={p}
              checked={provider === p}
              onChange={() => {
                setProvider(p);
                setError(null);
              }}
              className="size-4 accent-brand"
            />
            {PROVIDERS[p].label}
          </label>
        ))}
      </fieldset>
      <p className="text-sm text-muted">
        Crea una chiave su{" "}
        <a href={info.keyUrl} target="_blank" rel="noreferrer" className="font-bold underline">
          {new URL(info.keyUrl).hostname}
        </a>{" "}
        e incollala qui. Resta salvata solo su questo telefono. {info.note}
      </p>
      {error && (
        <p role="alert" className="text-sm text-alert">
          {error}
        </p>
      )}
      <input
        key={provider}
        name="key"
        type="password"
        autoComplete="off"
        placeholder={info.keyHint}
        aria-label="Chiave API"
        className="h-12 rounded-xl border border-line bg-ground px-3 text-base"
      />
      <button type="submit" className="h-12 rounded-full bg-ink font-extrabold text-ground">
        Salva chiave
      </button>
    </form>
  );
}
