# Menga Cook

Web app di cucina: impara stili diversi con video e lezioni, ricevi proposte di ricette ogni giorno, cerca per ingredienti e calorie, e tieni sotto controllo il frigo con scadenze e notifiche.

Questa prima versione contiene le fondamenta e la dispensa:

- login con link via email (Supabase Auth)
- navigazione mobile: Oggi, Frigo, Scansiona, Cerca, Scuola
- dispensa con frigo, freezer e dispensa, filtri e prodotti ordinati per scadenza
- scadenza stimata per categoria quando non la inserisci
- avviso nella schermata Oggi per i prodotti che scadono entro 2 giorni
- installabile sul telefono (manifest PWA)

Scansione del frigo, ricette, ricerca e scuola di cucina hanno già la loro schermata e arrivano nei prossimi passi.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Supabase (Postgres, Auth) · Vitest

## Avvio in locale

1. Crea un progetto gratuito su [supabase.com](https://supabase.com).
2. In Supabase apri **SQL Editor** ed esegui il file `supabase/migrations/20261128000000_pantry.sql` (oppure `supabase db push` con la CLI).
3. In **Authentication › URL Configuration** aggiungi `http://localhost:3000/auth/callback` agli URL di redirect.
4. Copia le variabili d'ambiente e inserisci URL e chiave publishable da **Project Settings › API**:

   ```bash
   cp .env.example .env.local
   ```

5. Installa e avvia:

   ```bash
   npm install
   npm run dev
   ```

   Apri http://localhost:3000, inserisci la tua email e usa il link che ricevi.

Senza le variabili Supabase l'app si avvia comunque e mostra un avviso al posto dei dati.

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | server di sviluppo |
| `npm run build` | build di produzione |
| `npm run lint` | ESLint |
| `npm test` | test con Vitest |

## Struttura

```
src/
  app/
    (app)/            schermate con barra di navigazione (Oggi, Frigo, Cerca, Scuola, Scansiona)
    login/            accesso con link via email
    auth/callback/    ritorno dal link di Supabase
  components/         barra di navigazione, icone, righe della dispensa
  lib/pantry.ts       logica scadenze (stime, urgenza, etichette) con test
  lib/supabase/       client Supabase per server e proxy
  proxy.ts            rinnova la sessione e protegge le pagine
supabase/migrations/  schema del database con row level security
```
