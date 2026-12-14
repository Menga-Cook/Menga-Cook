import Link from "next/link";
import { ChefHatIcon, ChevronIcon } from "@/components/icons";
import { Eyebrow } from "@/components/school/page-header";
import { collections, coreRecipes, guides, mainCourses, recipesByTechnique, TECHNIQUES } from "@/lib/school/catalog";

const GUIDE_EMOJI = { carne: "🥩", pesce: "🐟" } as const;

const LEVEL_STYLE = {
  base: "bg-basil text-ground",
  intermedio: "bg-brand-light text-white",
  avanzato: "bg-brand-dark text-white",
} as const;

export default function ScuolaPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <Eyebrow>Scuola di cucina</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          Impara le <em className="font-medium text-brand">tecniche</em>, poi cucina
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Ogni lezione spiega una tecnica e la mette in pratica con ricette descritte passo passo. I video, quando ci
          sono, aiutano ma non servono.
        </p>
      </header>

      <section aria-labelledby="corsi" className="flex flex-col gap-3">
        <h2 id="corsi" className="font-display text-xl font-bold">
          Corsi
        </h2>
        <ul className="flex flex-col gap-3">
          {mainCourses().map((course) => {
            const recipes = course.lessons.reduce((n, l) => n + coreRecipes(l).length, 0);
            return (
              <li key={course.slug}>
                <Link href={`/scuola/${course.slug}`} className={`flex items-center gap-3 rounded-2xl px-4 py-4 ${LEVEL_STYLE[course.level]}`}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-black/15">
                    <ChefHatIcon size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs tracking-[0.12em] uppercase opacity-85">Livello {course.level}</span>
                    <span className="block font-display text-xl leading-tight">{course.title}</span>
                    <span className="block text-sm opacity-85">
                      {course.lessons.length} lezioni · {recipes} ricette
                    </span>
                  </span>
                  <ChevronIcon size={18} />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-muted">Segui i corsi in ordine: base, intermedio, avanzato. Ogni corso usa quello che hai imparato nel precedente.</p>
      </section>

      <section aria-labelledby="carne-pesce" className="flex flex-col gap-3">
        <h2 id="carne-pesce" className="font-display text-xl font-bold">
          Carne e pesce
        </h2>
        <p className="-mt-1 text-sm text-muted">Conosci i tagli e i tipi, poi scegli la cottura giusta. Per la carne c&apos;è anche il barbecue.</p>
        <ul className="grid grid-cols-2 gap-2.5">
          {guides().map((c) => (
            <li key={c.slug}>
              <Link
                href={`/scuola/${c.slug}`}
                className="flex h-full flex-col gap-1 rounded-2xl bg-gradient-to-br from-brand to-brand-light px-4 py-4 text-white"
              >
                <span aria-hidden="true" className="text-3xl leading-none">
                  {c.guide ? GUIDE_EMOJI[c.guide] : null}
                </span>
                <span className="font-display text-xl leading-tight">{c.title}</span>
                <span className="text-xs leading-snug opacity-90">{c.subtitle}</span>
                <span className="mt-auto pt-1 text-xs font-bold">
                  {c.lessons.length} lezioni · {c.lessons.reduce((n, l) => n + l.recipes.length, 0)} ricette
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="facoltative" className="flex flex-col gap-3">
        <h2 id="facoltative" className="font-display text-xl font-bold">
          Ricette facoltative
        </h2>
        <p className="-mt-1 text-sm text-muted">Raccolte per esercitarti di più. Non fanno parte dei corsi.</p>
        <ul className="flex flex-col gap-2.5">
          {collections().map((c) => (
            <li key={c.slug}>
              <Link
                href={`/scuola/${c.slug}`}
                className="flex items-center gap-3 rounded-md border border-dashed border-line bg-card px-4 py-3"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-extrabold">{c.title}</span>
                  <span className="block text-sm text-muted">
                    {c.lessons.reduce((n, l) => n + l.recipes.length, 0)} ricette · {c.subtitle.toLowerCase()}
                  </span>
                </span>
                <ChevronIcon size={18} className="shrink-0 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tecniche" className="flex flex-col gap-3">
        <h2 id="tecniche" className="font-display text-xl font-bold">
          Ricette per tecnica
        </h2>
        <ul className="grid grid-cols-2 gap-2.5">
          {TECHNIQUES.map((t) => {
            const count = recipesByTechnique(t.id).filter((r) => (!r.course.collection || r.course.guide) && !r.recipe.optional).length;
            if (count === 0) return null;
            return (
              <li key={t.id}>
                <Link
                  href={`/scuola/tecniche/${t.id}`}
                  className="flex h-full flex-col gap-0.5 rounded-md border border-line bg-card px-3 py-3 shadow-[0_2px_0_var(--color-line)]"
                >
                  <span className="text-[15px] leading-tight font-extrabold">{t.name}</span>
                  <span className="text-xs leading-snug text-muted">{t.short}</span>
                  <span className="mt-auto pt-1 text-xs font-bold text-brand">
                    {count} {count === 1 ? "ricetta" : "ricette"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
