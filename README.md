# Menga Cook

Web app di cucina: impara stili diversi con video e lezioni, ricevi proposte di ricette ogni giorno, cerca per ingredienti e calorie, e tieni sotto controllo il frigo con scadenze e notifiche.

Questa prima versione contiene le fondamenta e la dispensa:

- navigazione mobile: Oggi, Frigo, Scansiona, Cerca, Scuola
- dispensa con frigo, freezer e dispensa, filtri e prodotti ordinati per scadenza
- scadenza stimata per categoria quando non la inserisci
- avviso nella schermata Oggi per i prodotti che scadono entro 2 giorni
- scansione del codice a barre con la fotocamera: il prodotto viene cercato su [Open Food Facts](https://world.openfoodfacts.org) e la scadenza stimata
- foto del frigo riconosciuta con l'AI: elenca tutti i prodotti, li controlli e li aggiungi in un colpo. Si sceglie tra Google Gemini (chiave gratuita da aistudio.google.com, con limiti giornalieri) e Anthropic Claude (a pagamento). La chiave si inserisce nell'app ed è salvata solo sul telefono (non c'è un server)
- installabile sul telefono (manifest PWA)

Foto del frigo con AI, ricette, ricerca e scuola di cucina hanno già la loro schermata e arrivano nei prossimi passi.

## Pubblicazione

L'app è un sito statico pubblicato con **GitHub Pages**: ogni push su `main` la ricostruisce e la pubblica su https://menga-cook.github.io/Menga-Cook/ (workflow in `.github/workflows/deploy.yml`).

Per attivarla la prima volta: **Settings › Pages › Build and deployment › Source: GitHub Actions**.

I prodotti della dispensa sono salvati nel browser (localStorage): restano sul dispositivo e non si sincronizzano tra telefono e computer. Per account e sincronizzazione servirà un backend.

## Stack

Next.js 16 (App Router, export statico) · React 19 · Tailwind CSS 4 · Vitest

## Avvio in locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000.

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
  app/(app)/            schermate con barra di navigazione (Oggi, Frigo, Cerca, Scuola, Scansiona)
  components/           barra di navigazione, icone, righe della dispensa
  lib/pantry.ts         logica scadenze (stime, urgenza, etichette) con test
  lib/pantry-store.ts   salvataggio della dispensa nel browser
  lib/food-lookup.ts    ricerca del codice a barre su Open Food Facts
  lib/fridge-vision.ts  riconoscimento dei prodotti da una foto (Claude; Gemini in fridge-vision-gemini.ts)
```
