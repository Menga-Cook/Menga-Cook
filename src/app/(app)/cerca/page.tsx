import Link from "next/link";
import { ChevronIcon } from "@/components/icons";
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
      <Link
        href="/cerca/ingrediente"
        className="flex items-center gap-3 rounded-2xl bg-brand px-4 py-3 text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl" aria-hidden="true">
          🥕
        </span>
        <span className="flex-1">
          <span className="block text-xs opacity-90">Hai in mente un ingrediente?</span>
          <span className="block font-display text-[17px] leading-tight font-bold">Ti dico cosa cucinarci</span>
        </span>
        <ChevronIcon size={18} />
      </Link>
      <Link href="/dieta" className="flex items-center gap-3 rounded-2xl border-[1.5px] border-basil bg-card px-4 py-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-basil-soft text-2xl" aria-hidden="true">
          🥗
        </span>
        <span className="flex-1">
          <span className="block text-xs text-muted">Piatti leggeri con le calorie giuste</span>
          <span className="block font-display text-[17px] leading-tight font-bold">La tua dieta della settimana</span>
        </span>
        <ChevronIcon size={18} className="text-muted" />
      </Link>
      <RecipeBrowser />
    </div>
  );
}
