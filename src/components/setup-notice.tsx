export function SetupNotice() {
  return (
    <div className="rounded-2xl border border-warn-soft bg-warn-soft p-4 text-sm text-warn">
      <p className="font-bold">Supabase non è ancora collegato.</p>
      <p className="mt-1">
        Copia <code>.env.example</code> in <code>.env.local</code>, inserisci URL e chiave del
        tuo progetto Supabase e riavvia l&apos;app. Le istruzioni sono nel README.
      </p>
    </div>
  );
}
