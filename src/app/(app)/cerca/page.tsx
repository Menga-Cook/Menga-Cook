import { Eyebrow } from "@/components/school/page-header";
import { RecipeBrowser } from "./recipe-browser";

export default function CercaPage() {
  return (
    <div className="flex flex-col gap-5">
      <header>
        <Eyebrow>Ricette</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          Cosa <em className="font-medium text-brand">cuciniamo</em>?
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Tutte le ricette di Menga Cook. Cerca per nome o per un ingrediente che hai in casa.
        </p>
      </header>
      <RecipeBrowser />
    </div>
  );
}
