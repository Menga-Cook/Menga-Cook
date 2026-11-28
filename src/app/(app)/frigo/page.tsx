import Link from "next/link";
import { PantryRow } from "@/components/pantry-row";
import { PlusIcon } from "@/components/icons";
import { SetupNotice } from "@/components/setup-notice";
import { getPantryItems } from "@/lib/pantry-data";
import { groupByUrgency, isLocation, LOCATION_LABELS, LOCATIONS, todayIso } from "@/lib/pantry";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const SECTIONS = [
  { key: "scaduto", title: "Scaduti", tone: "text-ink" },
  { key: "subito", title: "Da usare subito", tone: "text-alert" },
  { key: "settimana", title: "Questa settimana", tone: "text-muted" },
  { key: "ok", title: "Più avanti", tone: "text-muted" },
] as const;

export default async function FrigoPage({ searchParams }: PageProps<"/frigo">) {
  const { luogo } = await searchParams;
  const location = isLocation(luogo) ? luogo : null;

  const all = await getPantryItems();
  const items = location ? all.filter((i) => i.location === location) : all;
  const today = todayIso();
  const groups = groupByUrgency(items, today);

  const filters = [
    { href: "/frigo", label: "Tutti", count: all.length, active: !location },
    ...LOCATIONS.map((l) => ({
      href: `/frigo?luogo=${l}`,
      label: LOCATION_LABELS[l],
      count: all.filter((i) => i.location === l).length,
      active: location === l,
    })),
  ];

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Il mio frigo</h1>
        <Link
          href="/frigo/aggiungi"
          aria-label="Aggiungi prodotto"
          className="flex size-11 items-center justify-center rounded-full border border-line bg-card"
        >
          <PlusIcon size={20} />
        </Link>
      </header>

      {!isSupabaseConfigured && <SetupNotice />}

      <nav aria-label="Filtra per posizione" className="-mx-5 flex gap-2 overflow-x-auto px-5">
        {filters.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            aria-current={f.active ? "page" : undefined}
            className={`shrink-0 rounded-full px-4 py-2 text-sm ${
              f.active ? "bg-ink font-bold text-white" : "border border-line bg-card"
            }`}
          >
            {f.label} {f.count}
          </Link>
        ))}
      </nav>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-6 text-center">
          <p className="font-bold">Nessun prodotto qui</p>
          <p className="mt-1 text-sm text-muted">Aggiungi a mano quello che hai, oppure scansiona il frigo.</p>
          <Link
            href="/frigo/aggiungi"
            className="mt-4 inline-flex h-11 items-center rounded-full bg-brand px-5 font-bold text-white"
          >
            Aggiungi prodotto
          </Link>
        </div>
      ) : (
        SECTIONS.filter((s) => groups[s.key].length > 0).map((s) => (
          <section key={s.key} className="flex flex-col gap-2">
            <h2 className={`text-xs font-bold tracking-wide uppercase ${s.tone}`}>{s.title}</h2>
            <ul className="flex flex-col gap-2">
              {groups[s.key].map((item) => (
                <PantryRow key={item.id} item={item} today={today} />
              ))}
            </ul>
          </section>
        ))
      )}

      {items.length > 0 && (
        <p className="text-center text-xs text-muted">
          ~ = scadenza stimata. Tocca ✓ quando hai usato un prodotto.
        </p>
      )}
    </div>
  );
}
