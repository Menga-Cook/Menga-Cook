import type { Lesson } from "../../types";

export const salse: Lesson = {
  slug: "sughi-e-salse-di-base",
  technique: "salse",
  title: "Sughi e salse di base",
  summary: "Il sugo di pomodoro, la besciamella e una salsa veloce alla panna: ridurre, addensare con il roux, regolare la consistenza.",
  theory: [
    "Fare un sugo vuol dire concentrare il sapore e dare consistenza. Il sugo di pomodoro si fa per riduzione: cuocendo l'acqua evapora, gli zuccheri si concentrano e l'acidità si ammorbidisce. Per un sugo veloce bastano 15–20 minuti; più a lungo diventa più dolce e denso.",
    "La besciamella è una salsa madre della cucina classica: un roux (burro e farina in parti uguali, cotti insieme) che addensa il latte. Il roux va cotto un paio di minuti per perdere il sapore di farina cruda; poi il latte si aggiunge un po' alla volta per evitare grumi.",
    "Regola d'oro per le salse addensate con farina: roux caldo con latte tiepido o freddo, mai entrambi bollenti, e frusta sempre in mano.",
  ],
  keyPoints: [
    "Sugo: fuoco medio-basso, coperchio socchiuso, mescolare ogni tanto.",
    "Il basilico si aggiunge a fine cottura o a crudo, perché scuoce.",
    "Roux: stesso peso di burro e farina, cotto 2 minuti senza colorire.",
    "Besciamella: latte a filo e frusta; la salsa si addensa solo dopo il primo bollore.",
  ],
  mistakes: [
    "Sugo a fuoco alto senza coperchio: schizza e brucia sul fondo.",
    "Latte versato tutto insieme sul roux: grumi.",
    "Besciamella non cotta abbastanza: sa di farina.",
  ],
  recipes: [
    {
      slug: "sugo-di-pomodoro-e-basilico",
      dish: "base",
      title: "Sugo di pomodoro e basilico",
      intro: "La salsa che regge metà della cucina italiana. Imparala bene una volta e diventerà la base di decine di piatti.",
      technique: "salse",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 5,
      cookMinutes: 25,
      kcalPerServing: 90,
      equipment: ["Casseruola o padella alta", "Cucchiaio di legno", "Passaverdure o frullatore a immersione (facoltativo)"],
      ingredients: [
        { name: "Pomodori pelati", qty: 800, unit: "g", note: "2 barattoli; oppure passata" },
        { name: "Aglio", qty: 1, unit: "spicchio", note: "oppure mezza cipolla tritata" },
        { name: "Olio extravergine d'oliva", qty: 4, unit: "cucchiai" },
        { name: "Basilico fresco", note: "un mazzetto" },
        { name: "Sale", note: "q.b." },
        { name: "Zucchero", note: "un pizzico, solo se i pomodori sono acidi" },
      ],
      steps: [
        { text: "Schiaccia i pelati con le mani o con una forchetta in una ciotola, togliendo eventuali pezzi duri." },
        {
          text: "In casseruola scalda l'olio con l'aglio schiacciato a fuoco basso finché profuma.",
          minutes: 2,
        },
        {
          text: "Versa i pomodori (attenzione agli schizzi), aggiungi un pizzico di sale e un paio di foglie di basilico. Porta a bollore.",
        },
        {
          text: "Abbassa la fiamma e cuoci col coperchio socchiuso, mescolando ogni tanto, finché il sugo si è addensato e l'olio affiora in superficie.",
          minutes: 20,
          tip: "Quando passando il cucchiaio sul fondo resta una scia per un secondo, il sugo è pronto.",
        },
        {
          text: "Togli l'aglio, assaggia e regola di sale (un pizzico di zucchero se è aspro). Spegni e aggiungi abbondante basilico spezzettato a mano.",
        },
      ],
      whatYouLearn: ["Riduzione per concentrare il sapore.", "Come capire la giusta densità."],
      mistakes: ["Basilico cotto a lungo: diventa nero e perde profumo.", "Sugo troppo liquido: annacqua la pasta."],
      variants: [
        "All'arrabbiata: peperoncino nell'olio con l'aglio.",
        "Alla puttanesca: aggiungi olive, capperi e acciughe.",
      ],
      storage: "In frigo 4 giorni; in freezer 6 mesi.",
      video: { youtubeId: "kAbmoigT7dM", title: "Sugo di Pomodoro, Ricetta Classica" },
    },
    {
      slug: "besciamella",
      dish: "base",
      title: "Besciamella",
      intro: "Salsa vellutata per lasagne, cannelloni, verdure gratinate e croque monsieur. Senza grumi, garantito, se rispetti le temperature.",
      technique: "salse",
      difficulty: "facile",
      servings: 6,
      prepMinutes: 2,
      cookMinutes: 12,
      kcalPerServing: 150,
      equipment: ["Pentolino dal fondo spesso", "Frusta", "Pentolino per scaldare il latte"],
      ingredients: [
        { name: "Latte intero", qty: 500, unit: "ml" },
        { name: "Burro", qty: 40, unit: "g" },
        { name: "Farina 00", qty: 40, unit: "g" },
        { name: "Noce moscata", note: "una grattata" },
        { name: "Sale", qty: 1, unit: "pizzico" },
      ],
      steps: [
        { text: "Scalda il latte finché è caldo ma non bollente." },
        {
          text: "Sciogli il burro nel pentolino a fuoco basso. Aggiungi la farina tutta insieme e mescola con la frusta: ottieni una pasta liscia (roux).",
        },
        {
          text: "Cuoci il roux mescolando finché profuma di biscotto, senza farlo colorire.",
          minutes: 2,
        },
        {
          text: "Togli dal fuoco e versa un primo goccio di latte, sbattendo con la frusta: si formerà una pasta densa. Aggiungi il resto del latte a filo, sempre mescolando.",
          tip: "Allontanare il pentolino dal fuoco mentre aggiungi il latte è il trucco più semplice contro i grumi.",
        },
        {
          text: "Rimetti sul fuoco medio, sala, aggiungi la noce moscata e mescola senza sosta finché la salsa bolle e si addensa.",
          minutes: 5,
        },
        {
          text: "Cuoci ancora 2 minuti a fuoco basso. È pronta quando vela il dorso del cucchiaio e il segno del dito resta netto.",
        },
      ],
      whatYouLearn: ["Preparare e cuocere un roux.", "Addensare un liquido senza grumi."],
      mistakes: ["Fiamma alta: la besciamella si attacca e sa di bruciato.", "Smettere di mescolare durante il primo bollore."],
      variants: [
        "Più densa (per crocchette): 60 g di burro e 60 g di farina per 500 ml.",
        "Più fluida (per lasagne con pasta secca): 30 g + 30 g.",
      ],
      storage:
        "In frigo 3 giorni con una pellicola a contatto, così non fa la pelle. Si riprende con un goccio di latte e la frusta.",
      video: { youtubeId: "S6TG0kKAXeI", title: "Besciamella fatta in casa, facile e veloce" },
    },
    {
      slug: "pasta-al-salmone",
      optional: true,
      dish: "primo",
      title: "Pasta al salmone",
      intro:
        "Un classico veloce da tutti i giorni: salmone affumicato, un velo di panna e l'acqua di cottura per una salsa cremosa ma leggera. Pronta nel tempo di cuocere la pasta.",
      technique: "salse",
      difficulty: "facile",
      servings: 2,
      prepMinutes: 5,
      cookMinutes: 12,
      kcalPerServing: 640,
      equipment: ["Pentola capiente", "Padella larga", "Tagliere e coltello"],
      ingredients: [
        { name: "Pasta corta (penne, farfalle) o tagliatelle", qty: 180, unit: "g" },
        { name: "Salmone affumicato", qty: 120, unit: "g" },
        { name: "Panna fresca da cucina", qty: 100, unit: "ml" },
        { name: "Scalogno", qty: 1, note: "oppure ¼ di cipolla bianca" },
        { name: "Burro", qty: 15, unit: "g" },
        { name: "Scorza di limone", note: "grattugiata, non trattato" },
        { name: "Erba cipollina o prezzemolo", note: "un ciuffo" },
        { name: "Pepe nero", note: "q.b." },
        { name: "Sale grosso", qty: 20, unit: "g", note: "per 2 litri d'acqua" },
      ],
      steps: [
        {
          text: "Porta a bollore 2 litri d'acqua, aggiungi il sale grosso e cala la pasta.",
          tip: "Il salmone affumicato è già salato: non aggiungere altro sale alla salsa prima di averla assaggiata.",
        },
        {
          text: "Intanto trita finemente lo scalogno e taglia il salmone a striscioline di 1 cm. Tieni da parte qualche striscia per guarnire.",
        },
        {
          text: "In padella sciogli il burro a fuoco basso e fai appassire lo scalogno finché è trasparente, senza farlo colorire.",
          minutes: 3,
        },
        {
          text: "Aggiungi il salmone e scaldalo appena, mescolando: deve diventare rosato-opaco, non cuocere a lungo.",
          minutes: 1,
          tip: "Cotto troppo il salmone affumicato diventa stopposo e molto salato.",
        },
        {
          text: "Versa la panna e un mestolino di acqua di cottura, porta a leggero bollore e lascia restringere finché la salsa vela il cucchiaio.",
          minutes: 2,
        },
        {
          text: "Scola la pasta 1 minuto prima (tieni da parte una tazza d'acqua) e finisci la cottura in padella, mescolando e aggiungendo acqua di cottura se la salsa si asciuga.",
          minutes: 1,
        },
        {
          text: "Spegni, aggiungi scorza di limone, erba cipollina e una macinata di pepe. Completa con il salmone tenuto da parte e servi subito.",
        },
      ],
      whatYouLearn: [
        "Ridurre una salsa a base di panna fino alla giusta consistenza.",
        "Regolare la salsa con l'acqua di cottura invece di aggiungere altra panna.",
        "Dosare il sale quando un ingrediente è già sapido.",
      ],
      mistakes: [
        "Troppa panna: il piatto diventa pesante e copre il sapore del salmone.",
        "Salmone cotto a lungo: diventa asciutto e salato.",
        "Parmigiano sopra: con il pesce copre i sapori e appesantisce.",
      ],
      variants: [
        "Senza panna: salmone fresco a cubetti scottato in padella con olio, aglio e pomodorini, finito con prezzemolo.",
        "Con la vodka: sfuma lo scalogno con 2 cucchiai di vodka prima di aggiungere il salmone e lascia evaporare.",
        "Più leggera: sostituisci la panna con 2 cucchiai di formaggio spalmabile sciolti nell'acqua di cottura.",
      ],
      storage: "Va mangiata subito: riscaldata la salsa si separa e il salmone si asciuga.",
    },
  ],
};
