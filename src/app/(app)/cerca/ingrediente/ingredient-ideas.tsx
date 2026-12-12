"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { CheckIcon, ChevronIcon, ClockIcon } from "@/components/icons";
import { PROVIDERS, useAiSettings } from "@/lib/ai-key";
import { inPantry, QUICK_PICKS, suggestWithFallback, type Suggestion } from "@/lib/ingredient-ideas";
import { daysUntil, todayIso } from "@/lib/pantry";
import { usePantry } from "@/lib/pantry-store";
import { askRecipeIdeas, IdeasError, type AiIdea } from "@/lib/recipe-ideas-ai";
import { formatMinutes, getTechnique, totalMinutes } from "@/lib/school/catalog";

const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-3 py-1.5 text-sm font-bold ${
    active ? "border-brand bg-brand text-white" : "border-line bg-card text-ink"
  }`;

/** "Guanciale ?" (unsure AI guess) → "Guanciale". */
const cleanName = (name: string) => name.replace(/\s*\?$/, "").trim();

export function IngredientIdeas() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const ingredient = (params.get("i") ?? "").trim();
  const [draft, setDraft] = useState(ingredient);

  const items = usePantry();
  const today = todayIso();
  const pantry = useMemo(() => {
    const sorted = [...(items ?? [])].sort((a, b) => a.expires_on.localeCompare(b.expires_on));
    const seen = new Set<string>();
    return sorted.flatMap((i) => {
      const name = cleanName(i.name);
      const key = name.toLowerCase();
      if (!name || seen.has(key)) return [];
      seen.add(key);
      return [{ name, urgent: daysUntil(i.expires_on, today) <= 2 }];
    });
  }, [items, today]);
  const pantryNames = useMemo(() => pantry.map((p) => p.name), [pantry]);

  // Typed or picked, the ingredient may not be at home: by default you have it only
  // when it is in the pantry, and you can say otherwise.
  const fromPantry = useMemo(() => inPantry(ingredient, pantryNames), [ingredient, pantryNames]);
  const [haveChoice, setHaveChoice] = useState<{ for: string; haveIt: boolean } | null>(null);
  const haveIt = haveChoice?.for === ingredient ? haveChoice.haveIt : fromPantry;

  const { used, suggestions } = useMemo(
    () => (ingredient ? suggestWithFallback(ingredient, pantryNames, { haveIt }) : { used: "", suggestions: [] }),
    [ingredient, pantryNames, haveIt],
  );

  function choose(name: string) {
    setDraft(name);
    router.replace(name ? `${pathname}?i=${encodeURIComponent(name)}` : pathname, { scroll: false });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    choose(draft.trim());
  }

  const same = (a: string) => a.toLowerCase() === ingredient.toLowerCase();

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={onSubmit} className="flex gap-2" role="search">
        <label className="flex-1">
          <span className="sr-only">Ingrediente</span>
          <input
            type="search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Scrivi un ingrediente qualsiasi…"
            enterKeyHint="search"
            className="h-12 w-full rounded-full border border-line bg-card px-5 text-[15px] outline-none focus:border-brand"
          />
        </label>
        <button type="submit" className="h-12 shrink-0 rounded-full bg-brand px-5 font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]">
          Proponi
        </button>
      </form>

      {pantry.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-extrabold tracking-[0.12em] text-muted uppercase">Dal tuo frigo</span>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
            {pantry.slice(0, 12).map((p) => (
              <button key={p.name} type="button" className={chip(same(p.name))} aria-pressed={same(p.name)} onClick={() => choose(p.name)}>
                {p.urgent && <span aria-label="da usare presto" className="mr-1 inline-block size-2 rounded-full bg-sun align-middle" />}
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-extrabold tracking-[0.12em] text-muted uppercase">Idee veloci</span>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
          {QUICK_PICKS.map((name) => (
            <button key={name} type="button" className={chip(same(name))} aria-pressed={same(name)} onClick={() => choose(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>

      {ingredient && (
        <>
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-extrabold tracking-[0.12em] text-muted uppercase">Ce l&apos;hai già?</span>
            <div role="radiogroup" aria-label={`Hai già ${ingredient}?`} className="flex gap-2">
              {[
                { value: true, label: "Sì, ce l'ho" },
                { value: false, label: "No, lo compro" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={haveIt === o.value}
                  className={chip(haveIt === o.value)}
                  onClick={() => setHaveChoice({ for: ingredient, haveIt: o.value })}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <section aria-labelledby="ricette-title" className="flex flex-col gap-2.5">
            <h2 id="ricette-title" className="font-display text-xl font-bold" aria-live="polite">
              {suggestions.length === 0
                ? `Nessuna ricetta con “${ingredient}”`
                : `${suggestions.length} ${suggestions.length === 1 ? "ricetta" : "ricette"} con “${used}”`}
            </h2>
            {suggestions.length > 0 && used !== ingredient && (
              <p className="-mt-1 text-sm text-muted">Con “{ingredient}” non ho trovato niente, ecco le ricette con “{used}”.</p>
            )}
            {suggestions.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {suggestions.map((s) => (
                  <SuggestionCard key={s.ref.recipe.slug} suggestion={s} />
                ))}
              </ul>
            ) : (
              <p className="rounded-md border border-dashed border-line px-4 py-5 text-center text-sm text-muted">
                Nelle ricette di Menga Cook non c&apos;è ancora. Prova con un nome più semplice (es. “pollo” invece di “cosce di pollo”) o chiedi un&apos;idea all&apos;AI qui sotto.
              </p>
            )}
          </section>
          <AiIdeas key={`${ingredient}|${haveIt}`} ingredient={ingredient} pantry={pantryNames} haveIt={haveIt} />
        </>
      )}
    </div>
  );
}

function SuggestionCard({ suggestion }: { suggestion: Suggestion }) {
  const { ref, star, have, missing } = suggestion;
  const { recipe } = ref;
  return (
    <li>
      <Link
        href={`/scuola/ricette/${recipe.slug}`}
        className="flex items-center gap-3 rounded-md border border-line bg-card px-4 py-3 shadow-[0_2px_0_var(--color-line)]"
      >
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
            {getTechnique(recipe.technique)?.name}
            {star && <span className="rounded-full bg-sun-soft px-2 py-0.5 tracking-normal text-warn normal-case">★ protagonista</span>}
          </span>
          <span className="block font-display text-lg leading-tight font-bold">{recipe.title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <ClockIcon size={14} />
              {formatMinutes(totalMinutes(recipe))}
            </span>
            {recipe.kcalPerServing && <span>{recipe.kcalPerServing} kcal</span>}
            <span>
              hai {have.length} su {have.length + missing.length}
            </span>
          </span>
          {missing.length === 0 ? (
            <span className="mt-1 flex items-center gap-1 text-sm font-extrabold text-basil">
              <CheckIcon size={14} /> Hai tutto, si cucina!
            </span>
          ) : (
            <span className="mt-1 line-clamp-2 block text-sm text-muted">
              <span className="font-bold text-ink">Ti manca:</span> {missing.join(", ")}
            </span>
          )}
        </span>
        <ChevronIcon size={18} className="shrink-0 text-muted" />
      </Link>
    </li>
  );
}

type AiState = { status: "idle" } | { status: "loading" } | { status: "done"; ideas: AiIdea[] } | { status: "error"; message: string };

function AiIdeas({ ingredient, pantry, haveIt }: { ingredient: string; pantry: string[]; haveIt: boolean }) {
  const settings = useAiSettings();
  const [state, setState] = useState<AiState>({ status: "idle" });
  const abort = useRef<AbortController | null>(null);

  if (settings === undefined) return null;

  async function ask() {
    if (!settings) return;
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    setState({ status: "loading" });
    try {
      const ideas = await askRecipeIdeas(settings, ingredient, pantry, haveIt, controller.signal);
      setState({ status: "done", ideas });
    } catch (error) {
      if (controller.signal.aborted) return;
      setState({ status: "error", message: error instanceof IdeasError ? error.message : "Qualcosa è andato storto. Riprova." });
    }
  }

  return (
    <section aria-labelledby="ai-title" className="flex flex-col gap-3 rounded-md border-[1.5px] border-dashed border-brand bg-card p-4">
      <div>
        <h2 id="ai-title" className="font-display text-lg font-bold">
          Altre idee con l&apos;<em className="font-medium text-brand">AI</em>
        </h2>
        <p className="text-sm text-muted">
          {settings
            ? `Tre ricette nuove con ${ingredient}${pantry.length ? ", pensate con quello che hai già in casa" : ""}. Uso ${PROVIDERS[settings.provider].label}.`
            : "Per avere idee nuove oltre alle ricette dell'app serve la chiave AI, la stessa della foto del frigo."}
        </p>
      </div>

      {!settings ? (
        <Link href="/scansiona" className="flex h-11 items-center justify-center rounded-full border-[1.5px] border-ink font-extrabold">
          Attiva l&apos;AI
        </Link>
      ) : state.status === "loading" ? (
        <p role="status" className="text-center text-sm font-bold">
          Sto pensando a qualcosa di buono…
        </p>
      ) : (
        <button
          type="button"
          onClick={ask}
          className="h-11 rounded-full bg-brand font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]"
        >
          {state.status === "done" ? "Altre 3 idee" : "Proponimi 3 idee"}
        </button>
      )}

      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          {state.message}
        </p>
      )}

      {state.status === "done" && (
        <ul className="flex flex-col gap-2.5">
          {state.ideas.map((idea) => (
            <li key={idea.title}>
              <details className="group rounded-md border border-line bg-ground px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center gap-3">
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg leading-tight font-bold">{idea.title}</span>
                    {idea.intro && <span className="mt-0.5 block text-sm text-muted">{idea.intro}</span>}
                    {idea.minutes && (
                      <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                        <ClockIcon size={14} /> {formatMinutes(idea.minutes)}
                      </span>
                    )}
                  </span>
                  <ChevronIcon size={18} className="shrink-0 text-muted transition-transform group-open:rotate-90" />
                </summary>
                <div className="mt-3 flex flex-col gap-3 border-t border-line-soft pt-3 text-[15px] leading-relaxed">
                  <div>
                    <h3 className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">Ingredienti per 2</h3>
                    <ul className="mt-1 list-disc pl-5">
                      {idea.ingredients.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">Come si fa</h3>
                    <ol className="mt-1 list-decimal pl-5">
                      {idea.steps.map((s, n) => (
                        <li key={n}>{s}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
      {state.status === "done" && <p className="text-xs text-muted">Idee generate dall&apos;AI: controlla dosi e cotture.</p>}
    </section>
  );
}
