import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], display: "swap", variable: "--font-source-serif", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://mpos.medegnan.com"),
  title: "MPOS — 12 fonctions, 1 plateforme, 0 code à écrire",
  description: "MEDEGNAN Professional Operating System. Du cabinet solo à l'enseigne régionale, MPOS vous donne les outils, les protocoles et l'intelligence artificielle d'un cabinet de niveau international — sans en avoir les équipes."
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0d2137" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="fr" className={serif.variable}><body>{children}</body></html>);
}
