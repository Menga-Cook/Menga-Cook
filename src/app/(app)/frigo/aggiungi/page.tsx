import Link from "next/link";
import { BackIcon } from "@/components/icons";
import { SetupNotice } from "@/components/setup-notice";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AddItemForm } from "./add-item-form";

export default function AggiungiPage() {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center gap-2">
        <Link
          href="/frigo"
          aria-label="Torna al frigo"
          className="-ml-2 flex size-11 items-center justify-center rounded-full"
        >
          <BackIcon />
        </Link>
        <h1 className="font-display text-2xl font-bold">Aggiungi prodotto</h1>
      </header>
      {!isSupabaseConfigured && <SetupNotice />}
      <AddItemForm />
    </div>
  );
}
