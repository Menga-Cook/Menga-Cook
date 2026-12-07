import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito, Pacifico } from "next/font/google";
import "./globals.css";
import { basePath } from "@/lib/base-path";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"] });
const pacifico = Pacifico({ variable: "--font-pacifico", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Menga Cook",
  description: "Impara a cucinare, scopri ricette ogni giorno e non sprecare quello che hai in frigo.",
  // Paths in the manifest are relative to it, so it works under any base path.
  // Renamed from manifest.webmanifest so Chrome drops the cached one with the old icon.
  manifest: `${basePath}/menga-cook.webmanifest`,
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "any" },
      { url: `${basePath}/icon-v2-192.png`, type: "image/png", sizes: "192x192" },
    ],
    apple: { url: `${basePath}/apple-touch-icon.png`, sizes: "180x180" },
  },
  appleWebApp: { capable: true, title: "Menga Cook", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#e8502a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${nunito.variable} ${baloo.variable} ${pacifico.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
