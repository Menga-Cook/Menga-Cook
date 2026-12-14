import type { Course } from "../../types";
import { manzo } from "./01-manzo";
import { maiale } from "./02-maiale";
import { pollame } from "./03-pollame";
import { agnelloConiglio } from "./04-agnello-coniglio";
import { bbqDiretta, bbqIndiretta } from "./05-barbecue";

export const carne: Course = {
  slug: "carne",
  title: "Carne",
  subtitle: "I tagli e come cuocerli, più il barbecue",
  level: "base",
  collection: true,
  guide: "carne",
  description: [
    "Ogni animale ha tagli teneri da cuocere in fretta e tagli ricchi di collagene da cuocere a lungo. Qui impari a riconoscerli dal banco del macellaio e a scegliere la cottura giusta: è il segreto di metà delle ricette di carne.",
    "Nella sezione Barbecue trovi la brace diretta (bistecche, hamburger, spiedini) e quella indiretta con affumicatura (costine, pulled pork). Ogni ricetta elenca gli utensili che servono.",
  ],
  lessons: [manzo, maiale, pollame, agnelloConiglio, bbqDiretta, bbqIndiretta],
  sources: [
    { label: "Accademia Italiana della Cucina", url: "https://www.accademiaitalianadellacucina.it/" },
    { label: "GialloZafferano", url: "https://www.giallozafferano.it/" },
    { label: "J. Kenji López-Alt, The Food Lab" },
    { label: "Ministero della Salute, sicurezza alimentare in cucina", url: "https://www.salute.gov.it/" },
  ],
};
