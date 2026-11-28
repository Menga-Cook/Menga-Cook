import Link from "next/link";
import { ChevronIcon, ClockIcon } from "@/components/icons";
import { SetupNotice } from "@/components/setup-notice";
import { getPantryItems, getUserEmail } from "@/lib/pantry-data";
import { daysUntil, todayIso } from "@/lib/pantry";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { signOut } from "@/app/login/actions";

export default async function OggiPage() {
  const [items, email] = await Promise.all([getPantryItems(), getUserEmail()]);
  const today = todayIso();
  const soon = items.filter((i) => daysUntil(i.expires_on, today) <= 2);
  const dateLabel = new Date().toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Rome",
  });

  return (
    <div className="flex flex-col gap-5">
      <header>
        <p className="text-sm text-muted first-letter:uppercase">{dateLabel}</p>
        <h1 className="font-display text-3xl font-bold">Cosa cuciniamo oggi?</h1>
      </header>

      {!isSupabaseConfigured && <SetupNotice />}

      {soon.length > 0 && (
        <Link
          href="/frigo"
          className="flex items-center gap-3 rounded-2xl border border-[#f6d3c2] bg-alert-soft px-4 py-3.5"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-alert text-white">
            <ClockIcon size={20} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold">
              {soon.length === 1
                ? "1 prodotto scade entro 2 giorni"
                : `${soon.length} prodotti scadono entro 2 giorni`}
            </span>
            <span className="block truncate text-sm text-muted">
              {soon.slice(0, 4).map((i) => i.name).join(", ")}
            </span>
          </span>
          <ChevronIcon size={18} className="text-muted" />
        </Link>
      )}

      <section className="flex flex-col gap-2.5">
        <h2 className="font-display text-xl font-bold">Proposta del giorno</h2>
        <div className="rounded-2xl border border-dashed border-line bg-card p-5 text-sm text-muted">
          <p className="font-bold text-ink">Le ricette arrivano nel prossimo passo</p>
          <p className="mt-1">
            Qui vedrai ogni giorno tre ricette scelte per te, partendo da quello che sta per scadere.
          </p>
        </div>
      </section>

      <Link
        href="/frigo/aggiungi"
        className="flex h-12 items-center justify-center rounded-full bg-brand font-bold text-white"
      >
        Aggiungi un prodotto al frigo
      </Link>

      {email && (
        <form action={signOut} className="mt-4 text-center text-sm text-muted">
          Accesso come {email} ·{" "}
          <button type="submit" className="underline">
            Esci
          </button>
        </form>
      )}
    </div>
  );
}
