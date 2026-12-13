"use client";

import Link from "next/link";
import { daysUntil, todayIso } from "@/lib/pantry";
import { usePantry } from "@/lib/pantry-store";
import { dailyMenu } from "@/lib/daily-menu";
import { computeTargets, foodFilter, planDay, todayIndex } from "@/lib/diet";
import { useDiet } from "@/lib/diet-store";

type Row = { key: string; label: string; slug: string; title: string; kcal?: number; note?: string };

/** "Il menu di oggi": today's meals from the diet if there is one, otherwise three dishes chosen from the pantry. */
export function TodayMenu() {
  const items = usePantry();
  const diet = useDiet();
  const loading = items === null || diet === undefined;
  const today = todayIso();

  let rows: Row[] = [];
  let subtitle = "pensato con quello che hai in frigo";
  if (!loading && diet) {
    const d = todayIndex();
    const { dailyKcal } = computeTargets(diet.profile);
    subtitle = "dalla tua dieta";
    rows = planDay(diet.plan.days[d], dailyKcal, d, foodFilter(diet.profile), diet.plan.month)
      .filter((s) => s.slot.id === "colazione" || s.slot.id === "pranzo" || s.slot.id === "cena")
      .flatMap((s) => {
        const main = s.dishes[0];
        if (!main) return [];
        const side = s.dishes[1];
        return [{ key: s.slot.id, label: s.slot.label, slug: main.recipe.slug, title: main.recipe.title, kcal: s.kcal, note: side ? `con ${side.recipe.title.toLowerCase()}` : undefined }];
      });
  } else if (!loading) {
    const pantry = items.map((i) => ({ name: i.name, expiringSoon: daysUntil(i.expires_on, today) <= 2 }));
    if (pantry.length === 0) subtitle = "scelto per te, cambia ogni giorno";
    rows = dailyMenu(today, pantry).map((c) => ({
      key: c.label,
      label: c.label,
      slug: c.recipe.slug,
      title: c.recipe.title,
      kcal: c.recipe.kcalPerServing,
      note: c.uses.length ? `usa ${c.uses.slice(0, 2).join(", ").toLowerCase()}` : undefined,
    }));
  }

  return (
    <section
      aria-labelledby="menu-title"
      className="flex flex-col gap-3 rounded-md border border-line bg-card px-5 pt-5 pb-4 shadow-[0_2px_0_var(--color-line)]"
    >
      <div className="text-center">
        <h2 id="menu-title" className="text-[11px] font-extrabold tracking-[0.2em] text-basil uppercase">
          Il menu di oggi
        </h2>
        <p className="font-display text-[15px] text-muted italic">{loading ? " " : subtitle}</p>
      </div>
      {loading
        ? [0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-1 border-t border-line-soft py-2">
              <span className="h-3 w-16 rounded bg-line-soft" aria-hidden="true" />
              <span className="h-4 w-2/5 rounded bg-line-soft" aria-hidden="true" />
            </div>
          ))
        : rows.map((r) => (
            <Link key={r.key} href={`/scuola/ricette/${r.slug}`} className="flex flex-col gap-0.5 border-t border-line-soft py-2">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">{r.label}</span>
              <span className="flex items-baseline gap-1.5">
                <span className="font-display text-[17px] leading-tight font-bold">{r.title}</span>
                <span className="flex-1 -translate-y-1 border-b-[1.5px] border-dotted border-[#b9a58a]" aria-hidden="true" />
                {r.kcal && <span className="shrink-0 text-xs font-bold text-muted">{r.kcal} kcal</span>}
              </span>
              {r.note && <span className="text-xs text-muted">{r.note}</span>}
            </Link>
          ))}
      {!loading && diet && (
        <Link href="/dieta" className="border-t border-line-soft pt-3 text-center text-sm font-bold text-brand">
          Vedi tutta la giornata e le alternative
        </Link>
      )}
    </section>
  );
}
