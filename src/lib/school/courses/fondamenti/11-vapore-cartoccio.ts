import type { Lesson } from "../../types";

export const vaporeCartoccio: Lesson = {
  slug: "vapore-e-cartoccio",
  technique: "vapore-cartoccio",
  title: "Cottura a vapore e al cartoccio",
  summary: "Cuocere con il vapore, senza grassi: sapori puliti, colori vivi e piatti leggeri.",
  theory: [
    "Il vapore trasmette calore in modo delicato e costante: il cibo non è immerso nell'acqua, quindi perde meno sali minerali, vitamine e sapore rispetto alla bollitura. Le verdure restano colorate e croccanti.",
    "Il cartoccio è una cottura a vapore \"chiusa\": il cibo cuoce in un involucro di carta forno (o alluminio) con i suoi aromi e il poco liquido che rilascia. I profumi restano tutti dentro e si sprigionano quando lo apri a tavola.",
    "Sono le tecniche ideali per pesce e verdure e per chi cerca piatti leggeri: bastano un filo d'olio a crudo e un buon sale.",
  ],
  keyPoints: [
    "Il cibo non deve toccare l'acqua: solo il vapore.",
    "Tagli uniformi; le verdure più dure vanno messe prima.",
    "Cartoccio ben sigillato, ma con aria dentro per far circolare il vapore.",
    "Condisci con olio crudo dopo la cottura per gustarne il profumo.",
  ],
  mistakes: ["Coperchio che non chiude: il vapore esce e la cottura si allunga.", "Cartoccio troppo stretto o bucato: il pesce si asciuga."],
  recipes: [
    {
      slug: "branzino-al-cartoccio",
      dish: "secondo",
      dietMeals: ["cena"],
      title: "Branzino al cartoccio",
      intro: "Pesce intero, pomodorini, olive e erbe chiusi in un cartoccio: si prepara in 10 minuti e il forno fa il resto.",
      technique: "vapore-cartoccio",
      difficulty: "facile",
      servings: 2,
      prepMinutes: 15,
      cookMinutes: 25,
      kcalPerServing: 320,
      equipment: ["Carta da forno", "Teglia", "Forbici da cucina"],
      ingredients: [
        { name: "Branzino intero", qty: 1, note: "circa 600–700 g, già pulito e squamato dal pescivendolo" },
        { name: "Pomodorini", qty: 10 },
        { name: "Olive taggiasche o nere", qty: 15 },
        { name: "Capperi dissalati", qty: 1, unit: "cucchiaio" },
        { name: "Limone", qty: 0.5, note: "a fette sottili" },
        { name: "Aglio", qty: 1, unit: "spicchio" },
        { name: "Prezzemolo, timo o finocchietto", note: "qualche rametto" },
        { name: "Vino bianco", qty: 2, unit: "cucchiai" },
        { name: "Olio extravergine d'oliva", qty: 3, unit: "cucchiai" },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        { text: "Accendi il forno statico a 200 °C. Sciacqua il branzino e asciugalo bene dentro e fuori." },
        {
          text: "Sala e pepa la pancia del pesce e riempila con le fette di limone, l'aglio schiacciato e metà delle erbe.",
        },
        {
          text: "Stendi un foglio grande di carta forno (lungo il doppio del pesce) e adagia il branzino al centro. Distribuisci intorno pomodorini tagliati a metà, olive e capperi.",
        },
        {
          text: "Condisci con olio, vino, le erbe rimaste e un pizzico di sale.",
        },
        {
          text: "Chiudi il cartoccio: unisci i bordi lunghi sopra il pesce e ripiegali più volte su sé stessi, poi arrotola le estremità come una caramella. Deve restare un po' d'aria all'interno.",
          tip: "Inumidire e strizzare la carta forno la rende più facile da modellare.",
        },
        {
          text: "Metti il cartoccio sulla teglia e cuoci in forno.",
          minutes: 25,
          tip: "Regola generale: circa 20 minuti per un pesce da 500 g, 5 minuti in più ogni 100 g in più.",
        },
        {
          text: "Porta in tavola il cartoccio chiuso e aprilo davanti ai commensali. Il pesce è cotto quando la carne si stacca facilmente dalla lisca.",
        },
      ],
      whatYouLearn: ["Chiusura ermetica del cartoccio.", "Tempi di cottura del pesce intero in base al peso."],
      mistakes: ["Pesce non asciugato: il fondo diventa acquoso.", "Cuocere troppo: la carne diventa asciutta e fibrosa."],
      variants: ["Con filetti di branzino o orata: 12–15 minuti.", "Con patate a fettine sottilissime sotto il pesce."],
      storage: "Da mangiare subito; avanzato, la polpa sbriciolata condisce una pasta.",
      video: { youtubeId: "guiyLApc3bw", title: "Branzino al Cartoccio" },
    },
    {
      slug: "verdure-al-vapore",
      dish: "contorno",
      title: "Verdure al vapore con salsa allo yogurt",
      intro:
        "Un piatto leggero che insegna a cuocere verdure diverse insieme, ognuna al suo punto, mantenendo colore e croccantezza.",
      technique: "vapore-cartoccio",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 15,
      cookMinutes: 15,
      kcalPerServing: 140,
      equipment: ["Pentola con cestello per vapore (o vaporiera di bambù) e coperchio", "Ciotola con acqua e ghiaccio"],
      ingredients: [
        { name: "Broccoli", qty: 300, unit: "g", note: "a cimette" },
        { name: "Carote", qty: 2, note: "a rondelle oblique di 5 mm" },
        { name: "Zucchine", qty: 2, note: "a bastoncini" },
        { name: "Fagiolini", qty: 150, unit: "g" },
        { name: "Yogurt greco", qty: 200, unit: "g" },
        { name: "Limone", qty: 0.5, note: "succo e scorza" },
        { name: "Erba cipollina o menta", note: "q.b." },
        { name: "Olio extravergine d'oliva", note: "q.b." },
        { name: "Sale in fiocchi e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Metti 3 cm d'acqua nella pentola e portala a bollore. Il cestello non deve toccare l'acqua.",
        },
        {
          text: "Cuoci prima le verdure più dure: carote e fagiolini nel cestello con il coperchio.",
          minutes: 5,
        },
        {
          text: "Aggiungi i broccoli e dopo 3 minuti le zucchine. Prosegui finché tutte sono tenere ma ancora croccanti (la punta di un coltello entra con poca resistenza).",
          minutes: 6,
        },
        {
          text: "Se vuoi servirle fredde, immergile un minuto in acqua e ghiaccio: il colore resta brillante.",
        },
        {
          text: "Per la salsa mescola yogurt, succo e scorza di limone, erba cipollina tritata, un filo d'olio, sale e pepe.",
        },
        { text: "Servi le verdure con un filo d'olio crudo, sale in fiocchi e la salsa a parte." },
      ],
      whatYouLearn: ["Cottura a vapore scalata per tipo di verdura.", "Lo shock termico per mantenere il colore."],
      mistakes: ["Tutte le verdure insieme: alcune crude, altre sfatte.", "Salare l'acqua del vapore: è inutile."],
      variants: ["Al posto della salsa: maionese leggera (lezione Emulsioni) o hummus.", "Aggiungi patate novelle tagliate a metà (15 minuti)."],
      storage: "In frigo 2 giorni; ottime ripassate in padella con aglio e olio.",
    },
  ],
};
