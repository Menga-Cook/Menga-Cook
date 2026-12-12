import { Suspense } from "react";
import { BackLink, Eyebrow } from "@/components/school/page-header";
import { IngredientIdeas } from "./ingredient-ideas";

export default function IngredientePage() {
  return (
    <div className="flex flex-col gap-5">
      <BackLink href="/cerca" label="Tutte le ricette" />
      <header>
        <Eyebrow>Ricette da un ingrediente</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          Che ci faccio <em className="font-medium text-brand">con…</em>?
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Scrivi qualsiasi ingrediente, anche se non ce l&apos;hai, o sceglilo dal tuo frigo: ti propongo le ricette che lo usano, prima quelle per cui hai già quasi tutto.
        </p>
      </header>
      <Suspense>
        <IngredientIdeas />
      </Suspense>
    </div>
  );
}
