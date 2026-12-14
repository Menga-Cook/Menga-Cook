import type { Course } from "../../types";
import { pesceAzzurro, pesceBianco, pesciDaTrancio } from "./01-pesci";
import { cefalopodi, crostacei, molluschi, pesceAllaGriglia } from "./02-frutti-di-mare";

export const pesce: Course = {
  slug: "pesce",
  title: "Pesce",
  subtitle: "Pesci, molluschi e crostacei, tipo per tipo",
  level: "base",
  collection: true,
  guide: "pesce",
  description: [
    "Pesce bianco, azzurro, da trancio, bivalvi, cefalopodi e crostacei hanno carni diverse e chiedono cotture diverse. Qui impari a riconoscerli, a capire se sono freschi, a pulirli e a cuocerli al punto giusto.",
    "In fondo trovi la griglia, per portare il pesce sul barbecue. Ogni ricetta elenca gli utensili che servono.",
  ],
  lessons: [pesceBianco, pesceAzzurro, pesciDaTrancio, molluschi, cefalopodi, crostacei, pesceAllaGriglia],
  sources: [
    { label: "Ministero della Salute, Anisakis e consumo di pesce crudo", url: "https://www.salute.gov.it/" },
    { label: "GialloZafferano", url: "https://www.giallozafferano.it/" },
    { label: "Accademia Italiana della Cucina", url: "https://www.accademiaitalianadellacucina.it/" },
    { label: "Harold McGee, Il cibo e la cucina" },
  ],
};
