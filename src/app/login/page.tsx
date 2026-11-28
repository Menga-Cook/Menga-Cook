import { SetupNotice } from "@/components/setup-notice";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { errore } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-5 py-10">
      <div>
        <h1 className="font-display text-4xl font-bold">Menga Cook</h1>
        <p className="mt-2 text-muted">
          Impara a cucinare, scopri una ricetta nuova ogni giorno e non sprecare quello che hai in frigo.
        </p>
      </div>
      {!isSupabaseConfigured && <SetupNotice />}
      {errore && (
        <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
          Il link non è valido o è scaduto. Richiedine uno nuovo.
        </p>
      )}
      <LoginForm />
    </main>
  );
}
