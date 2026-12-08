import type { Course } from "../../types";
import { coltello } from "./01-coltello";
import { bollitura } from "./02-bollitura";
import { brodiRisotti } from "./03-brodi-risotti";
import { rosolatura } from "./04-rosolatura";
import { salse } from "./05-salse";
import { emulsioni } from "./06-emulsioni";
import { brasatura } from "./07-brasatura";
import { frittura } from "./08-frittura";
import { forno } from "./09-forno";
import { impasti } from "./10-impasti";
import { vaporeCartoccio } from "./11-vapore-cartoccio";

export const fondamenti: Course = {
  slug: "fondamenti-di-cucina",
  title: "Fondamenti di cucina",
  subtitle: "Il corso base: 11 tecniche, 23 ricette",
  level: "base",
  description: [
    "Il primo corso della scuola: le tecniche che stanno dietro a quasi ogni piatto, dal tagliere al forno. Ogni lezione spiega una tecnica (come funziona, i punti chiave, gli errori da evitare) e la mette in pratica con due ricette.",
    "Segui le lezioni in ordine: ognuna usa quello che hai imparato nelle precedenti. Il soffritto della prima lezione, per esempio, torna nel minestrone, nel ragù e nel risotto.",
  ],
  lessons: [
    coltello,
    bollitura,
    brodiRisotti,
    rosolatura,
    salse,
    emulsioni,
    brasatura,
    frittura,
    forno,
    impasti,
    vaporeCartoccio,
  ],
  sources: [
    { label: "GialloZafferano", url: "https://www.giallozafferano.it/" },
    { label: "Accademia Italiana della Cucina", url: "https://www.accademiaitalianacucina.it/" },
    { label: "Gambero Rosso", url: "https://www.gamberorosso.it/" },
    { label: "Pellegrino Artusi, La scienza in cucina e l'arte di mangiar bene (1891)" },
    { label: "Harold McGee, Il cibo e la cucina (On Food and Cooking)" },
  ],
};
