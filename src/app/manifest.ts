import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Menga Cook",
    short_name: "Menga Cook",
    description: "Ricette, scuola di cucina e il tuo frigo sotto controllo.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#1f6b45",
    lang: "it",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
