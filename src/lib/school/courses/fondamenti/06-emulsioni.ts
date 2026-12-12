import type { Lesson } from "../../types";

export const emulsioni: Lesson = {
  slug: "emulsioni",
  technique: "emulsioni",
  title: "Emulsioni: unire grassi e acqua",
  summary: "Perché olio e acqua a volte si legano in una crema: maionese e cacio e pepe spiegate passo passo.",
  theory: [
    "Olio e acqua normalmente non si mescolano. Un'emulsione è una crema in cui minuscole goccioline di uno sono disperse nell'altro, tenute insieme da un emulsionante: la lecitina del tuorlo, le proteine del formaggio o l'amido della pasta.",
    "Per riuscire servono tre cose: un emulsionante, energia (frusta, frullatore, mantecatura vigorosa) e il grasso aggiunto poco alla volta, soprattutto all'inizio.",
    "La temperatura conta. Nella maionese gli ingredienti devono essere alla stessa temperatura; nella cacio e pepe il formaggio non deve superare i 60–65 °C, altrimenti le proteine si stringono e fanno grumi (il formaggio \"fila\").",
  ],
  keyPoints: [
    "Ingredienti alla stessa temperatura (fuori dal frigo da 30 minuti).",
    "Grasso a filo, molto lentamente all'inizio.",
    "Se un'emulsione si rompe, si recupera ricominciando da un nuovo emulsionante (un tuorlo, un goccio d'acqua) e aggiungendo piano quella impazzita.",
  ],
  mistakes: [
    "Versare l'olio troppo in fretta: la maionese impazzisce.",
    "Pecorino su pasta bollente o in padella sul fuoco: grumi.",
  ],
  recipes: [
    {
      slug: "maionese-fatta-in-casa",
      dish: "base",
      title: "Maionese fatta in casa",
      intro: "Una salsa che sembra magia: un tuorlo e un bicchiere d'olio diventano una crema soda. Con il frullatore a immersione bastano 30 secondi.",
      technique: "emulsioni",
      difficulty: "media",
      servings: 6,
      prepMinutes: 10,
      cookMinutes: 0,
      kcalPerServing: 230,
      equipment: ["Frullatore a immersione con bicchiere stretto", "oppure ciotola e frusta"],
      ingredients: [
        { name: "Uovo intero freschissimo", qty: 1, note: "a temperatura ambiente; meglio pastorizzato" },
        { name: "Olio di semi di girasole", qty: 200, unit: "ml", note: "o metà girasole e metà extravergine delicato" },
        { name: "Succo di limone o aceto di vino bianco", qty: 1, unit: "cucchiaio" },
        { name: "Senape", qty: 1, unit: "cucchiaino", note: "facoltativa, aiuta l'emulsione" },
        { name: "Sale", qty: 1, unit: "pizzico" },
      ],
      steps: [
        {
          text: "Metodo veloce: nel bicchiere del frullatore metti l'uovo, il limone, la senape e il sale, poi versa sopra tutto l'olio. Lascia riposare 10 secondi perché l'uovo si depositi sul fondo.",
        },
        {
          text: "Appoggia il frullatore sul fondo, accendilo e non muoverlo finché vedi formarsi la crema bianca. Poi sollevalo lentamente per incorporare l'olio rimasto sopra.",
          minutes: 1,
        },
        {
          text: "Metodo a mano: in una ciotola sbatti 2 tuorli con sale e senape. Aggiungi l'olio goccia a goccia sbattendo senza sosta; quando la salsa si addensa puoi passare a un filo sottile.",
          tip: "Metti la ciotola su un canovaccio umido arrotolato: non si muove e hai entrambe le mani libere.",
        },
        {
          text: "A metà dell'olio aggiungi il limone per fluidificare, poi termina l'olio. Assaggia e regola.",
        },
        {
          text: "Se impazzisce: in una ciotola pulita metti un tuorlo nuovo e aggiungi la maionese impazzita a cucchiaini, sbattendo. Si ricompatta.",
        },
      ],
      whatYouLearn: ["Emulsione con lecitina del tuorlo.", "Come recuperare un'emulsione rotta."],
      mistakes: ["Olio extravergine forte al 100%: la salsa diventa amara.", "Uova fredde di frigo."],
      variants: [
        "Aioli: aggiungi uno spicchio d'aglio schiacciato.",
        "Salsa tartara: con capperi, cetriolini ed erba cipollina tritati.",
      ],
      storage: "Con uova crude: in frigo al massimo 2 giorni, ben chiusa. Non lasciarla fuori dal frigo.",
      video: { youtubeId: "IVNudRMVfZ4", title: "Come fare la maionese – ricetta classica" },
    },
    {
      slug: "cacio-e-pepe",
      dish: "primo",
      title: "Spaghetti cacio e pepe",
      intro:
        "Tre ingredienti e una tecnica precisa. La crema di pecorino si forma solo con la giusta temperatura e l'amido dell'acqua di cottura: è l'esame di maturità delle emulsioni.",
      technique: "emulsioni",
      difficulty: "impegnativa",
      servings: 2,
      prepMinutes: 5,
      cookMinutes: 12,
      kcalPerServing: 620,
      equipment: ["Pentola", "Padella larga", "Ciotola", "Frusta o forchetta", "Grattugia fine"],
      ingredients: [
        { name: "Spaghetti o tonnarelli", qty: 200, unit: "g" },
        { name: "Pecorino Romano", qty: 100, unit: "g", note: "grattugiato finissimo" },
        { name: "Pepe nero in grani", qty: 2, unit: "cucchiaini" },
        { name: "Sale grosso", note: "poco: il pecorino è salato" },
      ],
      steps: [
        {
          text: "Cuoci la pasta in poca acqua (circa 1,2 litri per 200 g) con metà del sale abituale: l'acqua sarà più ricca di amido.",
          tip: "Scola 2 minuti prima della fine della cottura indicata.",
        },
        {
          text: "Intanto pesta il pepe grossolanamente e tostalo in padella a secco per un minuto finché profuma. Aggiungi un mestolo di acqua di cottura e tieni da parte.",
        },
        {
          text: "In una ciotola metti il pecorino grattugiato finissimo e aggiungi poca acqua di cottura tiepida (non bollente), mescolando con la frusta fino a una crema densa e liscia.",
          tip: "L'acqua deve essere calda ma non più di 60–65 °C: lasciala riposare un minuto in un bicchiere prima di usarla.",
        },
        {
          text: "Scola la pasta nella padella col pepe e finisci la cottura a fuoco vivace aggiungendo acqua di cottura, come un risotto, finché è al dente e l'acqua si è ridotta e addensata.",
          minutes: 2,
        },
        {
          text: "Spegni il fuoco e aspetta 30 secondi. Aggiungi la crema di pecorino e mescola energicamente con la pinza, sollevando gli spaghetti. Aggiungi un goccio d'acqua se serve: la crema deve essere lucida e fluida.",
        },
        {
          text: "Servi subito con un'altra macinata di pepe.",
        },
      ],
      whatYouLearn: ["Emulsione con proteine del formaggio e amido.", "Controllo della temperatura per evitare grumi."],
      mistakes: [
        "Pecorino grattugiato grosso: si scioglie male e fa fili.",
        "Formaggio in padella sul fuoco: si rapprende in grumi gommosi.",
        "Pasta asciutta: senza acqua l'emulsione non si forma.",
      ],
      variants: ["Gricia: aggiungi guanciale rosolato.", "Con metà pecorino e metà parmigiano per un gusto più dolce."],
      storage: "Si mangia subito: la crema non regge il riscaldamento.",
      video: { youtubeId: "eUpzJs-k0Hg", title: "Spaghetti cacio e pepe – la ricetta originale di GialloZafferano" },
      sources: [{ label: "Gambero Rosso – la ricetta vera della cacio e pepe", url: "https://www.gamberorosso.it/attualita/ricetta-vera-cacio-pepe/" }],
    },
  ],
};
