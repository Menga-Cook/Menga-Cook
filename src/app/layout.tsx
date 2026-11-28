import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { basePath } from "@/lib/base-path";

const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Menga Cook",
  description: "Impara a cucinare, scopri ricette ogni giorno e non sprecare quello che hai in frigo.",
  // Paths in the manifest are relative to it, so it works under any base path.
  manifest: `${basePath}/manifest.webmanifest`,
  icons: { icon: `${basePath}/icon.svg`, apple: `${basePath}/icon.svg` },
  appleWebApp: { capable: true, title: "Menga Cook", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#b23a24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${nunito.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
