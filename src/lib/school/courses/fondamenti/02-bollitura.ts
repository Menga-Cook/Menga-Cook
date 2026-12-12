import type { Lesson } from "../../types";

export const bollitura: Lesson = {
  slug: "bollire-la-pasta-e-le-uova",
  technique: "bollitura",
  title: "Bollire: la pasta e le uova",
  summary: "Quanta acqua, quanto sale, quando calare la pasta e come usare l'acqua di cottura per legare il condimento.",
  theory: [
    "Bollire sembra la cosa più semplice del mondo, ma è qui che si decide se una pasta è buona. L'acqua deve bollire forte quando cali la pasta, così la temperatura risale subito e la superficie non diventa collosa.",
    "La regola di partenza è 1 litro d'acqua e 10 g di sale grosso ogni 100 g di pasta. Il sale va messo quando l'acqua bolle (si scioglie subito) e prima della pasta: è l'unico momento in cui la pasta si insaporisce anche dentro.",
    "L'acqua di cottura è un ingrediente: contiene l'amido rilasciato dalla pasta, che lega olio, burro e formaggi creando una crema. Per questo non si butta mai tutta e la pasta si scola 1–2 minuti prima, finendo la cottura in padella col condimento (\"risottare\" o \"mantecare\").",
    "Con le uova la bollitura è soprattutto una questione di tempo: da uova a temperatura ambiente immerse in acqua che bolle piano, 6 minuti danno un tuorlo cremoso, 8 minuti un tuorlo morbido ma rappreso, 10 minuti un uovo sodo.",
  ],
  keyPoints: [
    "1 l d'acqua e 10 g di sale ogni 100 g di pasta.",
    "Cala la pasta solo quando l'acqua bolle forte e mescola nel primo minuto.",
    "Niente olio nell'acqua: non serve a nulla e impedisce al sugo di aderire.",
    "Tieni da parte una tazza di acqua di cottura prima di scolare.",
    "Per le uova usa un timer e raffreddale subito in acqua fredda.",
  ],
  mistakes: [
    "Pentola troppo piccola: l'acqua smette di bollire e la pasta si attacca.",
    "Sciacquare la pasta sotto l'acqua: lavi via l'amido che serve a legare il sugo.",
    "Scolare la pasta e lasciarla nello scolapasta mentre il sugo è ancora da fare.",
    "Uova fredde di frigo buttate in acqua bollente: il guscio si crepa.",
  ],
  recipes: [
    {
      slug: "spaghetti-aglio-olio-peperoncino",
      dish: "primo",
      title: "Spaghetti aglio, olio e peperoncino",
      intro:
        "Pochi ingredienti, nessun posto dove nascondersi. È la lezione perfetta sulla cottura della pasta e su come l'acqua di cottura trasforma l'olio in una salsa cremosa.",
      technique: "bollitura",
      difficulty: "facile",
      servings: 2,
      prepMinutes: 5,
      cookMinutes: 12,
      kcalPerServing: 560,
      equipment: ["Pentola capiente", "Padella larga", "Pinza o forchettone"],
      ingredients: [
        { name: "Spaghetti", qty: 200, unit: "g" },
        { name: "Aglio", qty: 2, unit: "spicchi" },
        { name: "Peperoncino fresco o secco", qty: 1, note: "secondo gusto" },
        { name: "Olio extravergine d'oliva", qty: 5, unit: "cucchiai" },
        { name: "Prezzemolo fresco", note: "un ciuffo" },
        { name: "Sale grosso", qty: 20, unit: "g", note: "per 2 litri d'acqua" },
      ],
      steps: [
        {
          text: "Porta a bollore 2 litri d'acqua, aggiungi il sale grosso e cala gli spaghetti. Mescola nel primo minuto perché non si attacchino.",
          tip: "Imposta il timer a 2 minuti in meno rispetto alla confezione.",
        },
        {
          text: "Intanto sbuccia l'aglio e taglialo a fettine sottili; taglia il peperoncino a rondelle (togli i semi se lo vuoi meno piccante); trita il prezzemolo.",
        },
        {
          text: "Metti olio, aglio e peperoncino nella padella fredda e accendi a fuoco basso. L'aglio deve sfrigolare piano e diventare appena dorato.",
          minutes: 3,
          tip: "Se l'aglio diventa marrone scuro è bruciato: meglio ricominciare, altrimenti tutto il piatto sarà amaro.",
        },
        {
          text: "Spegni la padella e aggiungi subito un mestolo di acqua di cottura: ferma la cottura dell'aglio e inizia a formare la salsa.",
        },
        {
          text: "Scola gli spaghetti al dente (tieni da parte una tazza d'acqua) e trasferiscili nella padella. Riaccendi a fuoco vivace.",
        },
        {
          text: "Salta e mescola energicamente per 1–2 minuti, aggiungendo acqua di cottura poco alla volta: l'olio e l'amido si legano in una crema leggera che vela gli spaghetti.",
          minutes: 2,
        },
        {
          text: "Spegni, aggiungi il prezzemolo e un filo d'olio crudo. Servi subito.",
        },
      ],
      whatYouLearn: [
        "Proporzioni di acqua e sale per la pasta.",
        "Infusione dell'aglio nell'olio a fuoco basso.",
        "Mantecatura in padella con l'acqua di cottura.",
      ],
      mistakes: [
        "Pasta scolata cotta: in padella scuoce e diventa molle.",
        "Olio senza acqua di cottura: gli spaghetti restano unti invece che cremosi.",
        "Aglio bruciato.",
      ],
      variants: [
        "Pangrattato tostato in padella al posto del formaggio, per dare croccantezza.",
        "Aggiungi qualche pomodorino tagliato a metà insieme all'aglio.",
      ],
      storage: "Va mangiata subito: riscaldata perde la cremosità.",
      video: { youtubeId: "nyi5XdYRn5A", title: "Spaghetti aglio, olio e peperoncino" },
      sources: [
        { label: "Gambero Rosso – lo spaghetto aglio, olio e peperoncino di Bruno Barbieri", url: "https://www.gamberorosso.it/attualita/spaghetto-aglio-olio-peperoncino-bruno-barbieri/" },
      ],
    },
    {
      slug: "uova-sode-e-barzotte",
      dish: "secondo",
      dietMeals: ["spuntino"],
      title: "Uova alla coque, barzotte e sode",
      intro:
        "Tre risultati diversi dallo stesso uovo, cambiando solo il tempo. Imparare a controllare il tempo di bollitura ti serve per insalate, antipasti e colazioni.",
      technique: "bollitura",
      difficulty: "facile",
      servings: 2,
      prepMinutes: 2,
      cookMinutes: 10,
      kcalPerServing: 150,
      equipment: ["Pentolino", "Schiumarola o cucchiaio", "Ciotola con acqua e ghiaccio", "Timer"],
      ingredients: [
        { name: "Uova fresche", qty: 4, note: "a temperatura ambiente" },
        { name: "Acqua", note: "quanto basta a coprirle di 2 cm" },
        { name: "Sale e pepe", note: "per servire" },
      ],
      steps: [
        {
          text: "Togli le uova dal frigo almeno 15 minuti prima, oppure tienile 2 minuti in acqua tiepida: il guscio non si creperà per lo sbalzo di temperatura.",
        },
        {
          text: "Porta a bollore l'acqua nel pentolino, poi abbassa la fiamma finché bolle piano (bollicine leggere, non a scroscio).",
        },
        {
          text: "Cala le uova una alla volta con la schiumarola, appoggiandole sul fondo. Fai partire il timer.",
        },
        {
          text: "Scegli il tempo: 3–4 minuti alla coque (albume appena rappreso, tuorlo liquido), 6 minuti barzotte (tuorlo cremoso), 8 minuti morbide, 9–10 minuti sode.",
          tip: "Uova grandi (L/XL): aggiungi 30 secondi.",
        },
        {
          text: "Allo scadere trasferiscile subito nell'acqua e ghiaccio per 2–3 minuti: si ferma la cottura e si sbucciano più facilmente.",
        },
        {
          text: "Per sbucciarle batti il fondo largo (dove c'è la camera d'aria) e togli il guscio sotto un filo d'acqua.",
        },
      ],
      whatYouLearn: [
        "Il tempo come strumento di precisione nella bollitura.",
        "Lo shock termico per fermare la cottura.",
      ],
      mistakes: [
        "Bollore troppo forte: le uova sbattono e si rompono.",
        "Cuocerle oltre 12 minuti: il tuorlo diventa farinoso con un alone verde-grigio e odore di zolfo.",
      ],
      variants: [
        "Uova barzotte marinate per 2 ore in salsa di soia e acqua (1:1): ottime su riso e ramen.",
        "Uova sode schiacciate con maionese e erba cipollina per un'insalata di uova.",
      ],
      storage: "Le uova sode col guscio si conservano in frigo fino a 5 giorni.",
    },
  ],
};
