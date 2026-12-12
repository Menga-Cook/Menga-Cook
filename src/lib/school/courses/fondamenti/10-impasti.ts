import type { Lesson } from "../../types";

export const impasti: Lesson = {
  slug: "impasti-pasta-fresca-e-gnocchi",
  technique: "impasti",
  title: "Impasti: pasta fresca e gnocchi",
  summary: "Impastare, far riposare, stendere: come farina, uova e patate diventano pasta fatta in casa.",
  theory: [
    "Quando farina e liquido si incontrano e vengono lavorati, due proteine della farina formano il glutine: una rete elastica che dà struttura. Nella pasta all'uovo vogliamo un glutine forte (la sfoglia deve tirarsi sottile senza strapparsi); negli gnocchi lo vogliamo debole (devono essere morbidi, non gommosi).",
    "Per questo la pasta all'uovo si impasta a lungo (8–10 minuti) e poi riposa coperta almeno 30 minuti: il glutine si rilassa e la sfoglia si stende senza ritirarsi. Gli gnocchi invece si lavorano il meno possibile, con la minima farina necessaria.",
    "La proporzione classica della pasta all'uovo è 1 uovo ogni 100 g di farina. Le uova cambiano di dimensione: regolati sulla consistenza, l'impasto deve essere sodo, liscio e non appiccicoso.",
  ],
  keyPoints: [
    "Pasta all'uovo: impasta finché è liscia e setosa, poi riposo coperta.",
    "Spolvera con semola, non con farina: non viene assorbita e la pasta non si incolla.",
    "Gnocchi: patate farinose, vecchie, cotte con la buccia e schiacciate calde.",
    "Fai sempre uno gnocco di prova prima di formarli tutti.",
  ],
  mistakes: [
    "Saltare il riposo: la sfoglia si ritira e si strappa.",
    "Troppa farina negli gnocchi: diventano duri e gommosi.",
    "Patate novelle o bollite senza buccia: troppa acqua.",
  ],
  recipes: [
    {
      slug: "tagliatelle-all-uovo",
      dish: "primo",
      title: "Tagliatelle all'uovo fatte a mano",
      intro: "Farina, uova e un mattarello. La sfoglia tirata a mano è un rito della cucina emiliana e una grande lezione sul glutine.",
      technique: "impasti",
      difficulty: "impegnativa",
      servings: 4,
      prepMinutes: 60,
      cookMinutes: 3,
      kcalPerServing: 400,
      equipment: ["Spianatoia di legno", "Mattarello lungo (o macchina per la pasta)", "Forchetta", "Coltello", "Tarocco (raschietto)"],
      ingredients: [
        { name: "Farina 00 (o metà 00 e metà semola rimacinata)", qty: 400, unit: "g" },
        { name: "Uova medie", qty: 4, note: "a temperatura ambiente" },
        { name: "Semola rimacinata", note: "per spolverare" },
      ],
      steps: [
        {
          text: "Fai una fontana con la farina sulla spianatoia, rompi le uova al centro e sbattile con una forchetta, incorporando la farina dai bordi interni poco alla volta.",
        },
        {
          text: "Quando l'impasto è troppo denso per la forchetta, raccogli tutto con il tarocco e impasta con le mani: spingi con il palmo in avanti, ripiega, gira di un quarto e ripeti.",
          minutes: 10,
          tip: "Se è appiccicoso aggiungi un pizzico di farina; se si sbriciola, bagnati le mani.",
        },
        {
          text: "Quando è liscio, elastico e torna indietro se premuto con un dito, avvolgilo nella pellicola e lascialo riposare a temperatura ambiente.",
          minutes: 30,
        },
        {
          text: "Dividilo in 4 pezzi (tieni coperti quelli che aspettano). Stendi ogni pezzo con il mattarello partendo dal centro verso l'esterno, ruotando spesso la sfoglia, fino a 1 mm: devi intravedere il legno sotto.",
          tip: "Con la macchina: passa ogni pezzo dalla tacca più larga, piegalo in tre e ripassalo 2–3 volte, poi scendi di una tacca alla volta fino alla penultima.",
        },
        {
          text: "Lascia asciugare le sfoglie 10 minuti, spolverale di semola e arrotolale morbidamente. Taglia il rotolo a fette di 7–8 mm e srotolale subito a nidi.",
        },
        {
          text: "Cuoci in abbondante acqua salata: sono pronte quando tornano a galla e sono tenere.",
          minutes: 3,
        },
      ],
      whatYouLearn: ["Impasto a fontana.", "Sviluppo del glutine e riposo.", "Stendere una sfoglia sottile e uniforme."],
      mistakes: ["Sfoglia di spessore irregolare: cottura irregolare.", "Tagliare la sfoglia troppo umida: le tagliatelle si incollano."],
      variants: ["Con la stessa sfoglia: pappardelle (2 cm), lasagne, maltagliati.", "Condimento classico: ragù alla bolognese (lezione Brasare)."],
      storage:
        "Lasciale asciugare su un vassoio infarinato di semola: in frigo 1 giorno, oppure congela i nidi crudi su un vassoio e poi in sacchetto (3 mesi, si cuociono da congelati).",
      video: { youtubeId: "7B5FANDPO6Y", title: "Tagliatelle – pasta fresca all'uovo fatta in casa" },
    },
    {
      slug: "gnocchi-di-patate",
      dish: "primo",
      title: "Gnocchi di patate",
      intro: "Morbidi e leggeri, con il minimo di farina. Il segreto sta nella scelta delle patate e nel lavorare l'impasto il meno possibile.",
      technique: "impasti",
      difficulty: "media",
      servings: 4,
      prepMinutes: 40,
      cookMinutes: 40,
      kcalPerServing: 330,
      equipment: ["Pentola", "Schiacciapatate", "Spianatoia", "Rigagnocchi o forchetta", "Schiumarola"],
      ingredients: [
        { name: "Patate farinose a pasta bianca", qty: 1, unit: "kg", note: "vecchie, di dimensioni simili" },
        { name: "Farina 00", qty: 250, unit: "g", note: "circa: dipende dalle patate" },
        { name: "Uovo", qty: 1, note: "facoltativo, rende l'impasto più facile da lavorare" },
        { name: "Sale", qty: 1, unit: "pizzico" },
      ],
      steps: [
        {
          text: "Metti le patate intere con la buccia in acqua fredda, porta a bollore e cuoci finché una forchetta entra senza resistenza.",
          minutes: 35,
        },
        {
          text: "Pelale ancora calde (tienile con una forchetta) e schiacciale subito sulla spianatoia con lo schiacciapatate. Allargale e lasciale intiepidire per far uscire il vapore.",
          tip: "Più vapore esce, meno farina servirà.",
        },
        {
          text: "Aggiungi sale, uovo e circa due terzi della farina. Impasta velocemente con le mani, solo finché l'impasto è compatto e morbido. Aggiungi farina solo se si attacca troppo.",
        },
        {
          text: "Prova: forma uno gnocco e cuocilo in acqua bollente. Se si sfalda, aggiungi un po' di farina; se tiene, sei pronto.",
        },
        {
          text: "Dividi l'impasto e forma dei cilindri di 2 cm di diametro sulla spianatoia infarinata. Taglia pezzi di 2 cm.",
        },
        {
          text: "Se vuoi, rigali passandoli sul rigagnolo o sui rebbi di una forchetta con il pollice: le righe trattengono il sugo.",
        },
        {
          text: "Cuocili pochi alla volta in acqua bollente salata e scolali con la schiumarola appena salgono a galla.",
          minutes: 2,
        },
      ],
      whatYouLearn: ["Impasto a glutine minimo.", "Gestire l'umidità delle patate.", "Lo gnocco di prova."],
      mistakes: ["Impastare a lungo: gnocchi gommosi.", "Lasciarli crudi sulla spianatoia per ore: si appiccicano."],
      variants: ["Al pomodoro e basilico (lezione Sughi).", "Burro e salvia con parmigiano.", "Alla sorrentina: pomodoro e mozzarella, gratinati in forno."],
      storage:
        "Da crudi si congelano bene: distanziati su un vassoio infarinato, poi in sacchetto; si cuociono direttamente da congelati.",
      video: { youtubeId: "3amsYP8bnAA", title: "Gnocchi di patate fatti in casa – ricetta perfetta" },
    },
  ],
};
