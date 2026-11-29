"use client";

import { useCooked } from "@/lib/school/progress";

export function CourseProgress({ slugs }: { slugs: string[] }) {
  const cooked = useCooked();
  const done = cooked ? slugs.filter((s) => cooked.includes(s)).length : 0;
  const pct = Math.round((done / slugs.length) * 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-xs font-bold text-muted">
        <span>Il tuo percorso</span>
        <span>
          {done} di {slugs.length} ricette fatte
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line-soft" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Ricette fatte">
        <div className="h-full rounded-full bg-basil transition-[width]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
