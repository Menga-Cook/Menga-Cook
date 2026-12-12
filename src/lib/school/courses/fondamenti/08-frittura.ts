import type { Lesson } from "../../types";

export const frittura: Lesson = {
  slug: "friggere",
  technique: "frittura",
  title: "Friggere",
  summary: "Temperatura dell'olio, impanatura e pastella: fritti croccanti, asciutti e non unti.",
  theory: [
    "Friggere significa cuocere immergendo il cibo in un grasso a 160–180 °C. A quella temperatura l'acqua sulla superficie evapora di colpo e forma una crosta che sigilla l'interno: il cibo cuoce nel suo vapore e resta umido dentro e croccante fuori.",
    "Il fritto unto nasce quasi sempre da un olio troppo freddo: la crosta si forma tardi e il cibo assorbe olio. Il fritto bruciato fuori e crudo dentro viene invece da un olio troppo caldo o da pezzi troppo grossi.",
    "Per la frittura profonda servono oli con un punto di fumo alto: arachide (il più usato), girasole alto oleico o extravergine d'oliva. Per l'impanato \"alla milanese\" si usa tradizionalmente il burro chiarificato in padella, a bassa profondità.",
    "Pastella e impanatura proteggono il cibo e creano la crosta. Una pastella con acqua frizzante molto fredda resta leggera; l'impanatura classica segue l'ordine farina, uovo, pangrattato.",
  ],
  keyPoints: [
    "Usa un termometro da cucina, oppure prova con un pezzetto di pane: deve sfrigolare subito e dorare in circa 40 secondi.",
    "Pochi pezzi alla volta, per non far crollare la temperatura.",
    "Scola su una gratella o su carta paglia, non accatastare.",
    "Sala subito dopo la frittura, quando la superficie è ancora calda.",
    "Non lasciare mai l'olio caldo incustodito; tieni un coperchio a portata di mano e non usare mai acqua su un olio che prende fuoco.",
  ],
  mistakes: [
    "Olio freddo: fritto molle e unto.",
    "Cibo bagnato nell'olio: schizzi pericolosi.",
    "Riutilizzare troppe volte lo stesso olio: diventa scuro, fuma e dà cattivo sapore.",
  ],
  recipes: [
    {
      slug: "cotoletta-alla-milanese",
      dish: "secondo",
      title: "Cotoletta alla milanese",
      intro:
        "La costoletta di vitello con l'osso impanata e fritta nel burro. Insegna l'impanatura e la frittura in poco grasso, girando una sola volta.",
      technique: "frittura",
      difficulty: "media",
      servings: 2,
      prepMinutes: 15,
      cookMinutes: 10,
      kcalPerServing: 650,
      equipment: ["Padella larga dal fondo spesso", "Batticarne", "Tre piatti fondi", "Pinza o paletta"],
      ingredients: [
        { name: "Costolette di vitello con l'osso", qty: 2, note: "alte circa 2 cm; oppure fette di lonza" },
        { name: "Uova", qty: 2 },
        { name: "Pangrattato", qty: 150, unit: "g" },
        { name: "Burro chiarificato", qty: 150, unit: "g", note: "o burro normale più un cucchiaio d'olio" },
        { name: "Sale fino", note: "q.b." },
        { name: "Limone", note: "a spicchi, per servire" },
      ],
      steps: [
        {
          text: "Pulisci l'osso dalla carne nella parte finale. Batti leggermente la carne con il batticarne, solo per renderla uniforme (deve restare alta).",
        },
        {
          text: "Prepara due piatti: uova sbattute (senza sale) e pangrattato. Passa la carne nell'uovo, sgocciolala, poi nel pangrattato premendo bene con il palmo. Ripeti uovo e pangrattato per una panatura più spessa.",
          tip: "Usa una mano per l'uovo e l'altra per il pangrattato: niente dita impanate.",
        },
        {
          text: "Scalda il burro chiarificato in padella a fuoco medio: deve essere alto circa 1 cm e sfrigolare appena ci metti una briciola di pane.",
        },
        {
          text: "Adagia le cotolette e friggile finché la base è dorata. Bagna la superficie con il burro caldo usando un cucchiaio.",
          minutes: 5,
        },
        {
          text: "Girale una sola volta e cuoci l'altro lato finché è dorato.",
          minutes: 4,
        },
        {
          text: "Scolale su carta paglia o una gratella, sala subito e servi con spicchi di limone.",
        },
      ],
      whatYouLearn: ["Impanatura doppia.", "Frittura in poco grasso con il burro chiarificato."],
      mistakes: [
        "Burro normale a fuoco alto: brucia subito (il chiarificato no).",
        "Girarla più volte: la panatura si stacca.",
      ],
      variants: [
        "Orecchia d'elefante: fetta sottile battuta senza osso, più croccante.",
        "Con petto di pollo o di tacchino.",
      ],
      storage: "Da mangiare appena fatta; se avanza, riscaldala in forno a 200 °C (non nel microonde).",
      video: { youtubeId: "01-qXXTo8zM", title: "La costoletta alla milanese di Sonia Peronaci" },
    },
    {
      slug: "verdure-in-pastella",
      dish: "contorno",
      title: "Verdure in pastella croccante",
      intro: "Zucchine, peperoni, cipolle e fiori di zucca in una pastella leggera, croccante anche da tiepida.",
      technique: "frittura",
      difficulty: "media",
      servings: 4,
      prepMinutes: 20,
      cookMinutes: 15,
      kcalPerServing: 330,
      equipment: ["Pentola alta o wok", "Termometro da cucina (consigliato)", "Schiumarola", "Gratella o carta paglia"],
      ingredients: [
        { name: "Verdure miste", qty: 600, unit: "g", note: "zucchine, peperoni, cipolle, fiori di zucca, cavolfiore" },
        { name: "Farina 00", qty: 150, unit: "g" },
        { name: "Amido di mais o di riso", qty: 50, unit: "g" },
        { name: "Acqua frizzante ghiacciata", qty: 250, unit: "ml" },
        { name: "Olio di arachide per friggere", qty: 1, unit: "l" },
        { name: "Sale", note: "q.b." },
      ],
      steps: [
        {
          text: "Taglia le verdure in pezzi di spessore simile: zucchine a bastoncini, peperoni a strisce, cipolle ad anelli, cavolfiore a piccole cimette. Asciugale benissimo.",
        },
        {
          text: "Scalda l'olio a 175 °C nella pentola alta (riempila al massimo per metà).",
          tip: "Senza termometro: un goccio di pastella deve salire subito a galla sfrigolando.",
        },
        {
          text: "Solo ora prepara la pastella: in una ciotola mescola farina e amido, versa l'acqua ghiacciata e mescola poco con una frusta o le bacchette. Qualche grumo va bene.",
          tip: "Mescolare troppo sviluppa il glutine e la pastella diventa gommosa.",
        },
        {
          text: "Passa poche verdure per volta nella pastella, sgocciolale un attimo e calale nell'olio allontanandole da te.",
        },
        {
          text: "Friggi girandole finché sono croccanti e appena dorate.",
          minutes: 3,
        },
        {
          text: "Scolale sulla gratella, sala subito e procedi con le successive aspettando che l'olio torni in temperatura.",
        },
      ],
      whatYouLearn: ["Pastella leggera con acqua frizzante ghiacciata.", "Gestire la temperatura dell'olio tra un giro e l'altro."],
      mistakes: ["Pastella preparata in anticipo: perde le bolle e si scalda.", "Troppi pezzi insieme: si attaccano e si inzuppano."],
      variants: ["Con gamberi e calamari per un fritto misto.", "Sostituisci metà acqua con birra fredda per un sapore più deciso."],
      storage: "Da mangiare subito. L'olio, filtrato, si può riutilizzare una volta per fritture simili.",
    },
  ],
};
