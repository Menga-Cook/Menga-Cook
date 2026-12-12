import type { Lesson } from "../../types";

export const rosolatura: Lesson = {
  slug: "rosolare-e-saltare-in-padella",
  technique: "rosolatura",
  title: "Rosolare e saltare in padella",
  summary: "La crosticina dorata (reazione di Maillard): padella calda, cibo asciutto e pazienza prima di girare.",
  theory: [
    "Quando la superficie di carne, pesce o verdure supera circa 140 °C, zuccheri e proteine reagiscono tra loro e creano centinaia di nuovi aromi e il colore bruno-dorato: è la reazione di Maillard. È il motivo per cui una bistecca alla piastra sa di più di una bistecca bollita.",
    "Il nemico della rosolatura è l'acqua. Finché c'è umidità in superficie la temperatura resta intorno ai 100 °C e il cibo bolle invece di dorare. Per questo si asciuga bene il cibo, si scalda bene la padella e non la si riempie troppo.",
    "Saltare è la versione veloce: pezzi piccoli, fuoco alto, poco grasso e movimento continuo. Le verdure restano croccanti e prendono colore solo in alcuni punti.",
  ],
  keyPoints: [
    "Asciuga carne e verdure con carta da cucina prima di cuocerle.",
    "Scalda la padella prima del grasso, poi aggiungi l'olio: deve diventare fluido e luccicante.",
    "Non affollare la padella: lavora in più riprese se serve.",
    "Non girare subito: quando la crosta è formata il pezzo si stacca da solo.",
    "Sala la carne poco prima di cuocerla (o almeno 40 minuti prima), non a metà.",
  ],
  mistakes: [
    "Padella fredda: il cibo si attacca e rilascia acqua.",
    "Muovere continuamente la carne: non si forma mai la crosta.",
    "Troppi pezzi insieme: la temperatura crolla e tutto bolle nel proprio liquido.",
  ],
  recipes: [
    {
      slug: "petto-di-pollo-in-padella-al-limone",
      dish: "secondo",
      dietMeals: ["pranzo", "cena"],
      title: "Petto di pollo in padella al limone",
      intro:
        "Il petto di pollo ha fama di essere asciutto: con una buona rosolatura e un fondo sciolto col limone diventa succoso e saporito in un quarto d'ora.",
      technique: "rosolatura",
      difficulty: "facile",
      servings: 2,
      prepMinutes: 10,
      cookMinutes: 12,
      kcalPerServing: 320,
      equipment: ["Padella in acciaio o antiaderente", "Batticarne o mattarello", "Pinza", "Carta da cucina"],
      ingredients: [
        { name: "Petto di pollo", qty: 400, unit: "g", note: "2 fette spesse o 1 petto intero diviso" },
        { name: "Farina 00", qty: 2, unit: "cucchiai" },
        { name: "Olio extravergine d'oliva", qty: 2, unit: "cucchiai" },
        { name: "Burro", qty: 20, unit: "g" },
        { name: "Limone", qty: 1, note: "succo e un po' di scorza" },
        { name: "Brodo o acqua", qty: 80, unit: "ml" },
        { name: "Prezzemolo tritato", note: "q.b." },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Metti il pollo tra due fogli di carta da forno e battilo finché ha uno spessore uniforme di circa 1,5 cm.",
          tip: "Spessore uniforme = cottura uniforme: la parte sottile non si asciuga mentre quella spessa finisce di cuocere.",
        },
        {
          text: "Asciugalo con carta da cucina, salalo e infarinalo leggermente, scuotendo via l'eccesso.",
        },
        {
          text: "Scalda la padella a fuoco medio-alto per un minuto, aggiungi l'olio e, quando luccica, adagia il pollo allontanando la mano.",
        },
        {
          text: "Non toccarlo: lascialo cuocere finché la base è dorata e si stacca da sola.",
          minutes: 4,
        },
        {
          text: "Giralo, aggiungi il burro e abbassa a fuoco medio. Cuoci finché è cotto al centro (al tatto è sodo ed elastico; se hai un termometro, 70 °C al cuore).",
          minutes: 4,
        },
        {
          text: "Togli il pollo e tienilo al caldo su un piatto. Versa nella padella brodo e succo di limone e gratta il fondo con un cucchiaio di legno: i residui dorati si sciolgono nella salsa (deglassare).",
          minutes: 2,
        },
        {
          text: "Fai ridurre la salsa finché vela il cucchiaio, rimetti il pollo e il suo sughetto, gira una volta, completa con scorza di limone, prezzemolo e pepe.",
        },
      ],
      whatYouLearn: ["Rosolatura senza muovere il pezzo.", "Deglassare il fondo per creare una salsa."],
      mistakes: [
        "Pollo non asciugato: la farina diventa una pastella molle.",
        "Cuocerlo troppo \"per sicurezza\": oltre i 75 °C diventa stopposo.",
      ],
      variants: ["Con vino bianco al posto del limone e capperi: piccata.", "Con funghi saltati nella stessa padella."],
      storage: "In frigo 2 giorni; ottimo freddo, a fette, in un'insalata.",
    },
    {
      slug: "zucchine-trifolate",
      dish: "contorno",
      title: "Zucchine trifolate",
      intro:
        "Un contorno semplice che insegna a saltare le verdure: fuoco vivace, padella larga e zucchine che restano sode con qualche punto dorato.",
      technique: "rosolatura",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 10,
      cookMinutes: 10,
      kcalPerServing: 90,
      equipment: ["Padella larga", "Coltello", "Tagliere"],
      ingredients: [
        { name: "Zucchine", qty: 600, unit: "g", note: "sode e piccole" },
        { name: "Aglio", qty: 1, unit: "spicchio", note: "in camicia (con la buccia), schiacciato" },
        { name: "Olio extravergine d'oliva", qty: 3, unit: "cucchiai" },
        { name: "Prezzemolo o menta", note: "un ciuffo" },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Lava le zucchine, spunta le estremità e tagliale a rondelle di 4–5 mm, tutte uguali.",
        },
        {
          text: "Scalda bene la padella con l'olio e l'aglio schiacciato a fuoco medio-alto.",
        },
        {
          text: "Aggiungi le zucchine in un solo strato (se non ci stanno, fai due riprese) e lasciale ferme un minuto perché prendano colore.",
        },
        {
          text: "Salta o mescola ogni tanto finché sono dorate in alcuni punti ma ancora sode.",
          minutes: 7,
        },
        {
          text: "Sala solo alla fine, togli l'aglio e completa con prezzemolo o menta tritati e pepe.",
          tip: "Il sale all'inizio fa uscire l'acqua e le zucchine diventano lesse.",
        },
      ],
      whatYouLearn: ["Saltare a fuoco alto senza affollare la padella.", "Quando salare le verdure."],
      mistakes: ["Coperchio sulla padella: il vapore le lessa.", "Rondelle troppo sottili: si sfaldano."],
      variants: [
        "Funghi trifolati: stessa tecnica con champignon a fette e un goccio di vino bianco alla fine.",
        "Con pomodorini e origano negli ultimi 2 minuti.",
      ],
      storage: "In frigo 2 giorni; ottime per condire la pasta o in una frittata.",
    },
  ],
};
