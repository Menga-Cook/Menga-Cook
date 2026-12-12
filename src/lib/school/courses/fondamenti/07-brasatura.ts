import type { Lesson } from "../../types";

export const brasatura: Lesson = {
  slug: "brasare-e-stufare",
  technique: "brasatura",
  title: "Brasare e stufare",
  summary: "Rosolare, bagnare e cuocere a lungo a fuoco dolce: come i tagli più duri diventano tenerissimi.",
  theory: [
    "I tagli economici del manzo (spalla, cappello del prete, guancia, muscolo) sono ricchi di collagene, il tessuto connettivo che li rende duri. Con una cottura lunga, umida e a bassa temperatura (sotto il bollore) il collagene si trasforma in gelatina: la carne si sfilaccia con la forchetta e il sugo diventa vellutato.",
    "Brasato e stufato seguono lo stesso schema: rosolare bene la carne per dare sapore, aggiungere aromi e un liquido (vino, brodo, pomodoro) che copre in parte la carne, poi cuocere coperto, piano, per ore. Lo stufato o spezzatino usa pezzi piccoli; il brasato un pezzo intero.",
    "La pazienza è l'ingrediente principale: se la carne è dura, quasi sempre non è cotta troppo, ma troppo poco.",
  ],
  keyPoints: [
    "Scegli tagli con venature e tessuto connettivo, non il filetto.",
    "Rosola la carne in più riprese per non abbassare la temperatura.",
    "Dopo la rosolatura, sfuma col vino e raschia il fondo.",
    "Il liquido deve sobbollire appena: qualche bollicina ogni tanto.",
    "Il giorno dopo è più buono: il sapore si assesta e il grasso si toglie facilmente da freddo.",
  ],
  mistakes: [
    "Bollire forte: le fibre si stringono e la carne resta stopposa.",
    "Coprire la carne di liquido fin dall'inizio: si lessa invece di brasare.",
    "Usare tagli magri: si asciugano.",
  ],
  recipes: [
    {
      slug: "spezzatino-con-patate",
      dish: "secondo",
      title: "Spezzatino di manzo con patate",
      intro: "Il piatto unico della domenica. Insegna la rosolatura a più riprese e la cottura lenta che rende la carne morbidissima.",
      technique: "brasatura",
      difficulty: "media",
      servings: 4,
      prepMinutes: 25,
      cookMinutes: 120,
      kcalPerServing: 520,
      equipment: ["Casseruola di ghisa o pentola dal fondo spesso con coperchio", "Pinza", "Cucchiaio di legno"],
      ingredients: [
        { name: "Spalla o cappello del prete di manzo", qty: 800, unit: "g", note: "a cubi di 4 cm" },
        { name: "Patate a pasta gialla", qty: 600, unit: "g" },
        { name: "Cipolla", qty: 1 },
        { name: "Carota", qty: 1 },
        { name: "Sedano", qty: 1, unit: "costa" },
        { name: "Concentrato di pomodoro", qty: 2, unit: "cucchiai" },
        { name: "Vino rosso", qty: 200, unit: "ml" },
        { name: "Brodo caldo", qty: 500, unit: "ml", note: "circa" },
        { name: "Farina 00", qty: 2, unit: "cucchiai" },
        { name: "Rosmarino e alloro", note: "1 rametto e 2 foglie" },
        { name: "Olio extravergine d'oliva", qty: 4, unit: "cucchiai" },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Togli la carne dal frigo 30 minuti prima. Asciugala bene, salala e passala leggermente nella farina.",
        },
        {
          text: "Scalda l'olio nella casseruola a fuoco medio-alto e rosola la carne in 2–3 riprese, senza muoverla finché ogni lato è ben bruno. Mettila da parte.",
          minutes: 12,
          tip: "Il fondo scuro che si forma è sapore puro: non bruciarlo, ma non lavarlo via.",
        },
        {
          text: "Abbassa il fuoco e nella stessa pentola appassisci cipolla, carota e sedano tritati (aggiungi un filo d'olio se serve).",
          minutes: 6,
        },
        {
          text: "Aggiungi il concentrato e fallo tostare un minuto mescolando. Rimetti la carne con il suo sughetto e sfuma con il vino, raschiando il fondo.",
        },
        {
          text: "Quando il vino è quasi evaporato, aggiungi brodo fino a coprire la carne per due terzi, rosmarino e alloro. Copri e cuoci a fuoco minimo.",
          minutes: 75,
          tip: "Controlla ogni 20 minuti e aggiungi brodo caldo se il fondo si asciuga.",
        },
        {
          text: "Pela le patate, tagliale a tocchetti di 3 cm e aggiungile con un altro po' di brodo. Prosegui finché carne e patate sono tenerissime e il sugo è denso.",
          minutes: 40,
        },
        {
          text: "Togli rosmarino e alloro, regola di sale e pepe e lascia riposare 10 minuti prima di servire.",
        },
      ],
      whatYouLearn: ["Rosolatura a più riprese.", "Cottura lenta con liquido parziale.", "Riconoscere quando la carne è pronta: si spezza con la forchetta."],
      mistakes: ["Carne non asciugata: non rosola.", "Patate messe all'inizio: si sfaldano in purè."],
      variants: ["Con piselli negli ultimi 15 minuti.", "In bianco, solo con vino bianco e brodo, e polenta al posto delle patate."],
      storage: "In frigo 3 giorni, in freezer 3 mesi (meglio senza patate).",
      video: { youtubeId: "hu6P68x2ABY", title: "Spezzatino di manzo con patate" },
    },
    {
      slug: "ragu-alla-bolognese",
      dish: "base",
      title: "Ragù alla bolognese",
      intro:
        "Un grande classico basato sulla cottura lunga. La nostra versione segue le proporzioni della ricetta depositata dall'Accademia Italiana della Cucina a Bologna.",
      technique: "brasatura",
      difficulty: "media",
      servings: 6,
      prepMinutes: 20,
      cookMinutes: 180,
      kcalPerServing: 380,
      equipment: ["Casseruola dal fondo spesso (meglio terracotta o ghisa)", "Cucchiaio di legno"],
      ingredients: [
        { name: "Polpa di manzo macinata grossa", qty: 300, unit: "g", note: "cartella, sottospalla o pancia" },
        { name: "Pancetta distesa", qty: 150, unit: "g", note: "tritata a coltello" },
        { name: "Carota", qty: 50, unit: "g" },
        { name: "Sedano", qty: 50, unit: "g" },
        { name: "Cipolla", qty: 50, unit: "g" },
        { name: "Passata di pomodoro", qty: 300, unit: "g", note: "o pelati passati" },
        { name: "Vino bianco secco", qty: 100, unit: "ml" },
        { name: "Latte intero", qty: 100, unit: "ml" },
        { name: "Brodo", note: "q.b." },
        { name: "Olio extravergine d'oliva", qty: 3, unit: "cucchiai" },
        { name: "Sale e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Trita finemente carota, sedano e cipolla (brunoise). Trita la pancetta a coltello.",
        },
        {
          text: "Nella casseruola scalda l'olio e fai sciogliere la pancetta a fuoco medio-basso finché rilascia il grasso.",
          minutes: 5,
        },
        {
          text: "Aggiungi le verdure tritate e falle appassire dolcemente.",
          minutes: 8,
        },
        {
          text: "Alza il fuoco, aggiungi la carne macinata e sgranala con il cucchiaio. Rosola finché perde il colore rosso e inizia a sfrigolare.",
          minutes: 8,
          tip: "Se la carne rilascia acqua, continua finché evapora: è allora che inizia a rosolare.",
        },
        { text: "Sfuma con il vino e lascialo evaporare completamente." },
        {
          text: "Aggiungi la passata, mescola, copri e cuoci a fuoco bassissimo per almeno due ore e mezza. Aggiungi un mestolo di brodo quando si asciuga troppo.",
          minutes: 150,
        },
        {
          text: "Verso fine cottura aggiungi il latte poco alla volta: ammorbidisce l'acidità del pomodoro. Regola di sale e pepe.",
        },
      ],
      whatYouLearn: ["Fondo di soffritto e pancetta.", "Rosolare la carne macinata.", "Sobbollire a lungo controllando i liquidi."],
      mistakes: ["Cottura troppo breve: il ragù sa di carne e pomodoro separati, non di ragù.", "Fuoco alto: si attacca al fondo."],
      variants: ["Tradizionale con tagliatelle fresche (vedi lezione Impasti) o nelle lasagne con la besciamella."],
      storage: "In frigo 4 giorni, in freezer 3 mesi in porzioni.",
      video: { youtubeId: "dbrGZ3YkFSE", title: "Ragù alla Bolognese Classico, Ricetta Originale" },
      sources: [
        { label: "Accademia Italiana della Cucina – Ricetta del ragù alla bolognese depositata alla Camera di Commercio di Bologna" },
      ],
    },
  ],
};
