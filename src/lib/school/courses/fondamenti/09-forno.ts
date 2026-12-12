import type { Lesson } from "../../types";

export const forno: Lesson = {
  slug: "cuocere-al-forno",
  technique: "forno",
  title: "Cuocere al forno: arrosti e verdure",
  summary: "Calore secco e circolante: temperature, posizione delle teglie e come ottenere croccantezza.",
  theory: [
    "In forno il cibo è circondato da aria calda. L'aria trasmette il calore più lentamente dell'acqua o dell'olio: per questo arrosti e verdure al forno hanno tempi più lunghi, ma ottengono una superficie asciutta e dorata e un interno morbido.",
    "Statico o ventilato? Il forno statico scalda soprattutto da sopra e sotto, è delicato e adatto a torte e lasagne. Il ventilato muove l'aria, asciuga e dora di più: perfetto per patate e arrosti. Con il ventilato abbassa di circa 20 °C le temperature delle ricette pensate per lo statico.",
    "Lo spazio conta come in padella: verdure ammucchiate cuociono al vapore. Usa teglie larghe e uno strato solo.",
    "Per le carni, il riposo dopo la cottura è parte della ricetta: le fibre si rilassano e i succhi si ridistribuiscono, così non finiscono sul tagliere.",
  ],
  keyPoints: [
    "Preriscalda sempre il forno (almeno 15 minuti).",
    "Teglia a metà altezza per cotture uniformi; in alto per gratinare.",
    "Un termometro a sonda elimina ogni dubbio sulla cottura della carne.",
    "Lascia riposare la carne 10–15 minuti coperta con alluminio prima di tagliarla.",
  ],
  mistakes: ["Aprire continuamente il forno: la temperatura crolla.", "Teglia troppo piena.", "Tagliare l'arrosto appena sfornato."],
  recipes: [
    {
      slug: "patate-al-forno-croccanti",
      dish: "contorno",
      title: "Patate al forno croccanti",
      intro:
        "Croccanti fuori e cremose dentro grazie a una breve sbollentatura: l'amido in superficie crea una crosticina irresistibile.",
      technique: "forno",
      difficulty: "facile",
      servings: 4,
      prepMinutes: 15,
      cookMinutes: 50,
      kcalPerServing: 260,
      equipment: ["Pentola", "Scolapasta", "Teglia larga da forno"],
      ingredients: [
        { name: "Patate a pasta gialla", qty: 1, unit: "kg" },
        { name: "Olio extravergine d'oliva", qty: 5, unit: "cucchiai" },
        { name: "Rosmarino", qty: 2, unit: "rametti" },
        { name: "Aglio", qty: 2, unit: "spicchi", note: "in camicia" },
        { name: "Sale grosso", note: "per l'acqua e per finire" },
      ],
      steps: [
        { text: "Accendi il forno ventilato a 210 °C e metti dentro la teglia vuota con l'olio a scaldare." },
        {
          text: "Pela le patate e tagliale a spicchi o a tocchetti di 3–4 cm, tutti simili.",
        },
        {
          text: "Mettile in acqua fredda salata, porta a bollore e cuoci finché i bordi si ammorbidiscono ma il centro è ancora duro (la punta di un coltello entra con resistenza).",
          minutes: 6,
        },
        {
          text: "Scolale e lasciale asciugare a vapore 2 minuti. Poi scuoti lo scolapasta: i bordi si sfrangiano e diventano ruvidi.",
          tip: "Quei bordi rovinati sono quelli che diventeranno più croccanti.",
        },
        {
          text: "Versale con cautela nella teglia con l'olio caldo, girale per ungerle, aggiungi aglio e rosmarino. Distribuiscile in un solo strato.",
        },
        {
          text: "Cuoci girandole a metà cottura, finché sono dorate e croccanti su tutti i lati.",
          minutes: 45,
        },
        { text: "Sala con sale grosso appena sfornate." },
      ],
      whatYouLearn: ["Precottura per ottenere croccantezza.", "Teglia e olio preriscaldati."],
      mistakes: ["Patate ancora bagnate: non diventano croccanti.", "Strato doppio: vengono lesse."],
      variants: ["Con paprika affumicata e aglio in polvere.", "Con cipolle rosse a spicchi negli ultimi 20 minuti."],
      storage: "Meglio subito; avanzate, ripassale in padella o in forno caldo.",
      video: { youtubeId: "iv48bpQWjb8", title: "Patate al forno croccanti con sbianchitura, ricetta classica" },
    },
    {
      slug: "pollo-arrosto",
      dish: "secondo",
      title: "Pollo arrosto al limone e rosmarino",
      intro: "Un pollo intero con la pelle croccante e la carne succosa. Una volta capita la tecnica, è uno dei piatti più facili e scenografici.",
      technique: "forno",
      difficulty: "media",
      servings: 4,
      prepMinutes: 15,
      cookMinutes: 75,
      kcalPerServing: 480,
      equipment: ["Teglia da forno", "Termometro a sonda (consigliato)", "Spago da cucina", "Pennello"],
      ingredients: [
        { name: "Pollo intero", qty: 1.5, unit: "kg", note: "circa" },
        { name: "Limone", qty: 1 },
        { name: "Aglio", qty: 4, unit: "spicchi" },
        { name: "Rosmarino e salvia", note: "qualche rametto" },
        { name: "Olio extravergine d'oliva", qty: 3, unit: "cucchiai" },
        { name: "Vino bianco", qty: 100, unit: "ml" },
        { name: "Sale fino e pepe", note: "q.b." },
      ],
      steps: [
        {
          text: "Se puoi, il giorno prima asciuga il pollo, salalo dentro e fuori e lascialo in frigo scoperto: la pelle si asciuga e diventerà più croccante.",
          tip: "Non c'è tempo? Asciugalo benissimo con carta da cucina subito prima.",
        },
        { text: "Togli il pollo dal frigo 30 minuti prima. Accendi il forno statico a 200 °C." },
        {
          text: "Buca il limone con una forchetta e mettilo nella cavità del pollo con aglio e metà delle erbe. Lega le cosce con lo spago, così cuoce in modo uniforme.",
        },
        {
          text: "Spennella la pelle con l'olio, pepa e metti il pollo nella teglia con il petto verso l'alto, le erbe rimaste intorno.",
        },
        {
          text: "Cuoci, bagnandolo ogni 20 minuti con il suo fondo (dopo i primi 30 minuti aggiungi il vino nella teglia).",
          minutes: 70,
        },
        {
          text: "Il pollo è cotto quando, bucando la coscia nel punto più spesso, il liquido esce trasparente (o il termometro segna 75 °C nella coscia).",
        },
        {
          text: "Copri con alluminio e lascia riposare 15 minuti prima di tagliarlo. Servi con il fondo di cottura filtrato.",
        },
      ],
      whatYouLearn: ["Asciugare la pelle per renderla croccante.", "Controllare la cottura al cuore.", "Riposo della carne."],
      mistakes: ["Pollo freddo di frigo: fuori si asciuga prima che dentro sia cotto.", "Tagliarlo subito: perde tutti i succhi."],
      variants: ["Con patate nella stessa teglia (vedi ricetta precedente, aggiungile dopo 20 minuti).", "Con paprika e senape sulla pelle."],
      storage: "In frigo 3 giorni; la carne avanzata è ottima in insalata o nei panini.",
      video: { youtubeId: "9reJXBC16_s", title: "Pollo al forno intero con patate, ricetta della nonna" },
    },
  ],
};
