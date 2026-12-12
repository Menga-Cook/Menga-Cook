import type { Lesson } from "../../types";

export const brodiRisotti: Lesson = {
  slug: "brodi-e-risotti",
  technique: "brodi-risotti",
  title: "Brodi e risotti",
  summary: "Estrarre sapore dalle verdure con una cottura lenta, poi usarlo per un risotto: tostatura, brodo a mestoli, mantecatura.",
  theory: [
    "Un brodo è un'estrazione: l'acqua, scaldata a lungo e senza bollire forte, porta via aromi e sostanze dalle verdure (o dalla carne). Il fuoco basso è importante perché un bollore violento intorbidisce il brodo e rovina i profumi delicati.",
    "Il risotto è una tecnica a sé. Il riso giusto (Carnaroli, Arborio, Vialone Nano) ha molto amido in superficie: lo rilascia piano mentre assorbe il brodo, che si aggiunge un mestolo alla volta. È questo amido che rende il risotto cremoso senza panna.",
    "Le tre fasi sono sempre le stesse: tostatura (il riso asciutto scaldato nel grasso finché i chicchi diventano traslucidi e caldi al tatto), cottura (brodo caldo a mestoli, mescolando ogni tanto) e mantecatura (a fuoco spento, burro freddo e formaggio mescolati energicamente per creare la crema).",
  ],
  keyPoints: [
    "Il brodo per il risotto deve essere caldo e restare su fuoco basso accanto alla pentola.",
    "Tostare il riso 2–3 minuti a secco o nel soffritto: sigilla i chicchi e li fa restare al dente.",
    "Aggiungere brodo quando il precedente è quasi assorbito, non a pentola asciutta.",
    "Mantecare a fuoco spento, con burro freddo a pezzetti e formaggio grattugiato.",
    "Riposo di 1–2 minuti coperto prima di servire: il risotto deve \"fare l'onda\" nel piatto.",
  ],
  mistakes: [
    "Brodo freddo: ogni mestolo blocca la cottura e il riso cuoce in modo irregolare.",
    "Mescolare in continuazione con troppa energia: rompe i chicchi.",
    "Lavare il riso: porta via l'amido che fa la crema.",
    "Mantecare con il fuoco acceso: il formaggio fila e il burro si separa.",
  ],
  recipes: [
    {
      slug: "brodo-vegetale",
      dish: "base",
      title: "Brodo vegetale",
      intro:
        "Il brodo di casa, molto più buono dei dadi. Serve per risotti, minestre e per allungare sughi e brasati.",
      technique: "brodi-risotti",
      difficulty: "facile",
      servings: 6,
      prepMinutes: 10,
      cookMinutes: 60,
      kcalPerServing: 15,
      equipment: ["Pentola capiente", "Colino a maglie fitte", "Mestolo"],
      ingredients: [
        { name: "Acqua fredda", qty: 2.5, unit: "l" },
        { name: "Cipolla", qty: 1, unit: "grande", note: "con un po' di buccia per il colore" },
        { name: "Carote", qty: 2 },
        { name: "Sedano", qty: 2, unit: "coste", note: "con le foglie" },
        { name: "Pomodoro maturo", qty: 1, note: "facoltativo" },
        { name: "Prezzemolo", note: "qualche gambo" },
        { name: "Pepe in grani", qty: 5 },
        { name: "Sale grosso", qty: 1, unit: "cucchiaino" },
      ],
      steps: [
        {
          text: "Lava bene le verdure. Taglia la cipolla a metà, carote e sedano in 3–4 pezzi grandi: pezzi grossi rilasciano sapore lentamente senza sfaldarsi.",
        },
        {
          text: "Metti tutto nella pentola con l'acqua fredda. Partire da freddo permette un'estrazione più completa.",
        },
        {
          text: "Porta a bollore, poi abbassa al minimo: la superficie deve appena fremere. Cuoci col coperchio socchiuso.",
          minutes: 60,
        },
        {
          text: "Sala solo alla fine, assaggiando. Filtra con il colino senza schiacciare le verdure (intorbidirebbero il brodo).",
        },
      ],
      whatYouLearn: ["Estrazione lenta partendo da acqua fredda.", "Il \"fremito\" al posto del bollore."],
      mistakes: [
        "Bollire forte per fare prima: il brodo diventa torbido e sa di verdura cotta.",
        "Mettere troppe verdure dal sapore forte (cavoli, peperoni) che coprono il resto.",
      ],
      variants: [
        "Brodo di carne: aggiungi 500 g di muscolo di manzo e un osso, cuoci 3 ore schiumando ogni tanto.",
        "Le verdure del brodo, frullate, diventano una vellutata.",
      ],
      storage: "In frigo 3 giorni; in freezer 3 mesi, anche in cubetti per avere sempre piccole dosi.",
    },
    {
      slug: "risotto-alla-parmigiana",
      dish: "primo",
      title: "Risotto alla parmigiana",
      intro:
        "Il risotto più semplice è anche la lezione più completa: tostatura, cottura a mestoli e mantecatura, senza altri ingredienti a distrarre.",
      technique: "brodi-risotti",
      difficulty: "media",
      servings: 4,
      prepMinutes: 10,
      cookMinutes: 20,
      kcalPerServing: 480,
      equipment: ["Casseruola dal fondo spesso", "Pentolino per il brodo", "Cucchiaio di legno", "Mestolo"],
      ingredients: [
        { name: "Riso Carnaroli", qty: 320, unit: "g" },
        { name: "Brodo vegetale caldo", qty: 1.2, unit: "l", note: "circa" },
        { name: "Cipolla", qty: 0.5, note: "piccola, tritata finissima" },
        { name: "Burro", qty: 60, unit: "g", note: "20 g per il soffritto, 40 g freddi per mantecare" },
        { name: "Parmigiano Reggiano grattugiato", qty: 80, unit: "g" },
        { name: "Vino bianco secco", qty: 80, unit: "ml", note: "facoltativo" },
        { name: "Sale", note: "q.b." },
      ],
      steps: [
        {
          text: "Tieni il brodo caldo su un fuoco basso vicino alla casseruola. Taglia il burro per la mantecatura a cubetti e rimettilo in frigo.",
        },
        {
          text: "Sciogli 20 g di burro nella casseruola e appassisci la cipolla a fuoco dolce finché è trasparente.",
          minutes: 4,
        },
        {
          text: "Aggiungi il riso e tostalo a fuoco medio mescolando, finché i chicchi sono lucidi, caldi al tatto e quasi traslucidi ai bordi.",
          minutes: 3,
        },
        {
          text: "Sfuma con il vino e lascialo evaporare completamente.",
          tip: "Senza vino, passa direttamente al brodo.",
        },
        {
          text: "Aggiungi due mestoli di brodo e mescola. Quando il brodo è quasi assorbito, aggiungine un altro mestolo. Continua così mescolando ogni tanto.",
          minutes: 16,
          tip: "Il riso deve restare sempre coperto da un velo di liquido, mai asciutto e mai annegato.",
        },
        {
          text: "Assaggia dal 15° minuto: il chicco deve essere morbido fuori e ancora leggermente consistente al centro. Regola di sale.",
        },
        {
          text: "Spegni il fuoco. Aggiungi il burro freddo e il parmigiano e mescola con energia, muovendo anche la pentola avanti e indietro: si forma la crema.",
        },
        {
          text: "Copri e lascia riposare un minuto. Il risotto è giusto quando, scuotendo il piatto, si muove \"a onda\".",
        },
      ],
      whatYouLearn: ["Tostatura del riso.", "Cottura per assorbimento.", "Mantecatura a fuoco spento."],
      mistakes: [
        "Riso troppo asciutto alla fine: dopo la mantecatura si rapprende. Meglio un mestolo di brodo in più.",
        "Formaggio aggiunto sul fuoco: diventa filante e appiccicoso.",
      ],
      variants: [
        "Allo zafferano (alla milanese): sciogli una bustina in un mestolo di brodo e aggiungila a metà cottura.",
        "Ai funghi: aggiungi a metà cottura funghi trifolati a parte.",
      ],
      storage:
        "Avanzato, in frigo 2 giorni: perfetto per fare il riso al salto o gli arancini.",
      video: { youtubeId: "MRdESGFn8xk", title: "Risotto alla parmigiana" },
    },
  ],
};
