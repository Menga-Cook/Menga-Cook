import type { Lesson } from "../../types";

export const coltello: Lesson = {
  slug: "il-coltello-e-i-tagli",
  technique: "coltello",
  title: "Il coltello e i tagli di base",
  summary: "Come impugnare il coltello e tagliare cipolla, carote e sedano in modo regolare e sicuro.",
  theory: [
    "Ogni ricetta comincia dal tagliere. Tagliare in modo regolare non è una questione estetica: pezzi della stessa misura cuociono nello stesso tempo, quindi nessuno resta crudo mentre un altro brucia.",
    "Bastano un coltello da cuoco (lama da 18–22 cm) ben affilato e un tagliere stabile. Un coltello che taglia bene è più sicuro di uno smussato, perché non scivola e non richiede forza.",
    "L'impugnatura corretta è \"a pinza\": pollice e indice stringono la lama subito dopo il manico, le altre dita avvolgono il manico. La mano che tiene l'alimento forma un \"artiglio\": punte delle dita piegate verso l'interno, nocche in avanti che fanno da guida alla lama.",
    "I tagli che userai di continuo: julienne (bastoncini sottili di 2–3 mm), brunoise (cubetti di 2–3 mm, si ottiene tagliando la julienne di traverso), dadolata o macedonia (cubetti di circa 1 cm), rondelle (fette tonde) e chiffonade (striscioline di foglie arrotolate, per basilico e insalate).",
  ],
  keyPoints: [
    "Fissa il tagliere: sotto un canovaccio umido non si muove.",
    "Crea sempre una base piatta: taglia una fetta dal lato tondo di carote e patate prima di procedere.",
    "La lama scorre in avanti e in giù con un movimento a dondolo; la punta resta quasi sempre sul tagliere.",
    "Le nocche della mano guida toccano il piatto della lama: così le dita non vanno mai sotto il filo.",
    "Raccogli i pezzi con il dorso della lama, non con il filo, che altrimenti si rovina.",
  ],
  mistakes: [
    "Usare un coltello poco affilato: schiaccia invece di tagliare e scivola.",
    "Tenere le dita distese sull'alimento.",
    "Tagliare pezzi di misure diverse nello stesso piatto: cotture irregolari.",
    "Tritare la cipolla \"a caso\" picchiettando: si ammacca, perde acqua e diventa amara in padella.",
  ],
  video: { youtubeId: "uJ1MaLo8CTg", title: "Tecniche di taglio: come tagliare alla brunoise" },
  recipes: [
    {
      slug: "soffritto-classico",
      dish: "base",
      title: "Soffritto classico",
      intro:
        "La base di sughi, ragù, minestre e risotti. Allenarsi sul soffritto vuol dire esercitarsi sulla brunoise di cipolla, carota e sedano e imparare il primo fuoco dolce.",
      technique: "coltello",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 15,
      cookMinutes: 10,
      kcalPerServing: 80,
      equipment: ["Coltello da cuoco", "Tagliere", "Padella o casseruola dal fondo spesso", "Cucchiaio di legno"],
      ingredients: [
        { name: "Cipolla bianca o dorata", qty: 1, unit: "media", note: "circa 100 g" },
        { name: "Carota", qty: 1, unit: "media", note: "circa 70 g" },
        { name: "Sedano", qty: 1, unit: "costa", note: "circa 50 g" },
        { name: "Olio extravergine d'oliva", qty: 3, unit: "cucchiai" },
        { name: "Sale fino", note: "un pizzico" },
      ],
      steps: [
        {
          text: "Pela la cipolla lasciando attaccata la radice: terrà insieme gli strati mentre tagli. Dividila a metà dall'alto verso la radice e appoggia ogni metà sul lato piatto.",
        },
        {
          text: "Incidi la mezza cipolla con tagli verticali paralleli distanti 2–3 mm, fermandoti a 1 cm dalla radice. Poi fai uno o due tagli orizzontali paralleli al tagliere, sempre senza arrivare alla radice.",
          tip: "La mano guida è ad artiglio sopra la cipolla, il coltello entra di piatto con calma.",
        },
        {
          text: "Ora taglia di traverso, dalla punta verso la radice: la cipolla cade già in cubetti regolari (brunoise). Scarta la radice.",
        },
        {
          text: "Pela la carota, taglia una fetta sottile lungo un lato per creare una base piatta, poi riducila in fette di 2–3 mm. Impila le fette e tagliale in bastoncini (julienne), poi raggruppa i bastoncini e tagliali in cubetti.",
        },
        {
          text: "Togli i filamenti più duri al sedano con un pelapatate, taglialo in bastoncini sottili per il lungo e poi a cubetti come la carota.",
        },
        {
          text: "Metti olio e verdure nella padella ancora fredda con un pizzico di sale. Accendi a fuoco medio-basso.",
          tip: "Partire a freddo fa scaldare olio e verdure insieme: il soffritto appassisce senza bruciare.",
        },
        {
          text: "Cuoci mescolando spesso finché le verdure sono morbide, lucide e la cipolla è trasparente, senza colorire.",
          minutes: 10,
        },
      ],
      whatYouLearn: [
        "Brunoise di cipolla con la radice come \"cerniera\".",
        "Julienne e cubetti di carota e sedano partendo da una base piatta.",
        "Cottura dolce: appassire senza rosolare.",
      ],
      mistakes: [
        "Fuoco troppo alto: la cipolla brucia prima di ammorbidirsi e dà amaro a tutto il piatto.",
        "Cubetti troppo grandi: restano croccanti dentro il sugo.",
        "Sale dimenticato: è il sale che aiuta le verdure a rilasciare acqua e ad appassire.",
      ],
      variants: [
        "Per un ragù o uno stracotto si aggiunge spesso pancetta tritata.",
        "Con burro al posto dell'olio il soffritto è più dolce, ottimo per i risotti.",
      ],
      storage:
        "Il trito crudo si congela in porzioni (anche in un vassoio per cubetti di ghiaccio) per 3 mesi; si usa direttamente da congelato.",
      sources: [{ label: "GialloZafferano – Come tagliare le verdure", url: "https://www.giallozafferano.com/recipes/How-to-cut-vegetables.html" }],
    },
    {
      slug: "minestrone-di-verdure",
      dish: "primo",
      dietMeals: ["pranzo", "cena"],
      title: "Minestrone di verdure",
      intro:
        "Un piatto che è anche un esercizio di taglio: tante verdure diverse, tutte a dadini della stessa misura, così cuociono insieme e ogni cucchiaiata è completa.",
      technique: "coltello",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 30,
      cookMinutes: 45,
      kcalPerServing: 220,
      equipment: ["Coltello da cuoco", "Tagliere", "Pentola capiente", "Mestolo"],
      ingredients: [
        { name: "Soffritto (cipolla, carota, sedano)", qty: 1, unit: "dose", note: "vedi ricetta Soffritto classico" },
        { name: "Patate", qty: 2, unit: "medie", note: "circa 300 g" },
        { name: "Zucchine", qty: 2, unit: "medie" },
        { name: "Fagiolini", qty: 100, unit: "g" },
        { name: "Cavolo verza o bietole", qty: 150, unit: "g" },
        { name: "Fagioli borlotti già cotti", qty: 240, unit: "g", note: "1 barattolo sgocciolato" },
        { name: "Pomodori pelati", qty: 2, note: "oppure 1 cucchiaio di concentrato" },
        { name: "Acqua o brodo vegetale", qty: 1.5, unit: "l" },
        { name: "Crosta di parmigiano", qty: 1, unit: "pezzo", note: "facoltativa, ben raschiata" },
        { name: "Olio extravergine d'oliva", note: "q.b." },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Prepara il soffritto nella pentola grande, come nella ricetta dedicata.",
          minutes: 10,
        },
        {
          text: "Intanto taglia tutte le verdure a dadini di circa 1 cm (macedonia). Patate: base piatta, fette da 1 cm, bastoni, cubi. Zucchine: tagliale in quattro per il lungo e poi a pezzetti. Fagiolini: pezzi da 1 cm. Verza: striscioline sottili.",
          tip: "Tienile separate per tipo: entrano in pentola in momenti diversi secondo la durezza.",
        },
        {
          text: "Aggiungi al soffritto patate e fagiolini, fai insaporire 2–3 minuti mescolando.",
        },
        {
          text: "Unisci i pelati schiacciati, l'acqua o il brodo caldo e la crosta di parmigiano. Porta a bollore, poi abbassa a fuoco dolce con il coperchio socchiuso.",
          minutes: 20,
        },
        {
          text: "Aggiungi zucchine, verza e fagioli. Prosegui la cottura finché le verdure sono tenere e il brodo si è un po' addensato. Sala alla fine.",
          minutes: 20,
          tip: "Schiacciando un mestolo di patate e fagioli contro la parete della pentola il minestrone diventa più cremoso.",
        },
        {
          text: "Togli la crosta, servi con un filo d'olio crudo e pepe macinato.",
        },
      ],
      whatYouLearn: [
        "Taglio a macedonia regolare su verdure di forma diversa.",
        "Ordine di cottura: prima le verdure dure, poi quelle tenere.",
      ],
      mistakes: [
        "Mettere tutto insieme: le zucchine si sfaldano prima che le patate siano cotte.",
        "Salare all'inizio con il brodo pronto: rischi che riducendosi diventi troppo salato.",
      ],
      variants: [
        "Aggiungi 150 g di pasta corta o riso negli ultimi 10–12 minuti, con un po' d'acqua in più.",
        "In estate prova con fagioli freschi, piselli e basilico a crudo.",
      ],
      storage: "In frigo 3 giorni in un contenitore chiuso; si congela bene senza pasta per 3 mesi.",
    },
  ],
};
