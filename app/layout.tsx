import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { SITE } from "@/lib/conteudo";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--fonte-texto",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--fonte-titulo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.nome} — o clima de qualquer cidade num globo 3D`,
  description: SITE.descricaoLonga,
  applicationName: SITE.nome,
  keywords: ["clima", "tempo", "previsão", "temperatura", "umidade", "vento", "globo 3D"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.nome,
    title: `${SITE.nome} — o clima de qualquer cidade num globo 3D`,
    description: SITE.descricaoLonga,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  icons: {
    icon: "/clima.png",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "Weather City",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0f1e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
