import type { Course } from "../../types";
import { aCrudo } from "./01-a-crudo";
import { cerealiLegumi } from "./02-cereali-legumi";
import { secondiPadella } from "./03-secondi-padella";
import { fornoLeggero, vaporeLeggero } from "./04-forno-vapore";

export const cucinaLeggera: Course = {
  slug: "cucina-leggera",
  title: "Cucina leggera",
  subtitle: "Piatti buoni per la dieta, dalla colazione alla cena",
  level: "base",
  collection: true,
  description: [
    "Le ricette che il piano dieta di Menga Cook ti propone: colazioni, spuntini, pranzi e cene sazianti con le calorie sotto controllo. Ogni ricetta ha le calorie a porzione e il piano ti dice quanta porzione mangiare.",
    "Le tecniche sono quelle del corso base, usate con meno grassi: pesare gli ingredienti, misurare l'olio, cuocere con forno, vapore e padella ben calda.",
  ],
  lessons: [aCrudo, cerealiLegumi, secondiPadella, fornoLeggero, vaporeLeggero],
  sources: [
    { label: "CREA, Linee guida per una sana alimentazione (2018)", url: "https://www.crea.gov.it/web/alimenti-e-nutrizione/-/linee-guida-per-una-sana-alimentazione-2018" },
    { label: "SINU, LARN – Livelli di assunzione di riferimento di nutrienti (IV revisione)" },
    { label: "GialloZafferano", url: "https://www.giallozafferano.it/" },
  ],
};
