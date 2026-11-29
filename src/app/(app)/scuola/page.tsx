import Link from "next/link";
import { ChefHatIcon, ChevronIcon } from "@/components/icons";
import { Eyebrow } from "@/components/school/page-header";
import { COURSES, recipesByTechnique, TECHNIQUES } from "@/lib/school/catalog";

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
          {COURSES.map((course) => {
            const recipes = course.lessons.reduce((n, l) => n + l.recipes.length, 0);
            return (
              <li key={course.slug}>
                <Link href={`/scuola/${course.slug}`} className="flex items-center gap-3 rounded-2xl bg-basil px-4 py-4 text-ground">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-basil-dark">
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
        <p className="text-sm text-muted">Altri corsi in arrivo: cucina regionale, pesce, pasticceria, cucine dal mondo.</p>
      </section>

      <section aria-labelledby="tecniche" className="flex flex-col gap-3">
        <h2 id="tecniche" className="font-display text-xl font-bold">
          Ricette per tecnica
        </h2>
        <ul className="grid grid-cols-2 gap-2.5">
          {TECHNIQUES.map((t) => {
            const count = recipesByTechnique(t.id).length;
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
