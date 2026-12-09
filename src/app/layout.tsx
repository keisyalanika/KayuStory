import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Allura,
  Amiri,
  Cormorant_Garamond,
  Dancing_Script,
  EB_Garamond,
  Fraunces,
  Great_Vibes,
  Italianno,
  Libre_Baskerville,
  Lora,
  Manrope,
  Noto_Sans_Javanese,
  Noto_Sans_Sundanese,
  Noto_Serif_Balinese,
  Noto_Serif_Devanagari,
  Noto_Serif_JP,
  Noto_Serif_KR,
  Noto_Serif_SC,
  Noto_Serif_Thai,
  Parisienne,
  Playfair_Display,
  Sacramento,
} from "next/font/google";

import { AppProviders } from "@/components/shared/trpc-provider";
import { siteConfig } from "@/lib/config/site";

import "lenis/dist/lenis.css";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const parisienne = Parisienne({
  variable: "--font-parisienne",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const sacramento = Sacramento({
  variable: "--font-sacramento",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const italianno = Italianno({
  variable: "--font-italianno",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSansJavanese = Noto_Sans_Javanese({
  variable: "--font-noto-sans-javanese",
  subsets: ["javanese", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifBalinese = Noto_Serif_Balinese({
  variable: "--font-noto-serif-balinese",
  subsets: ["balinese", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSansSundanese = Noto_Sans_Sundanese({
  variable: "--font-noto-sans-sundanese",
  subsets: ["sundanese", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-noto-serif-thai",
  subsets: ["thai", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifSc = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifJp = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  weight: "400",
  display: "swap",
  preload: false,
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    apple: "/favicon.png",
  },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6efe4",
};

const fontVariables = [
  fraunces.variable,
  manrope.variable,
  greatVibes.variable,
  parisienne.variable,
  allura.variable,
  dancingScript.variable,
  sacramento.variable,
  italianno.variable,
  alexBrush.variable,
  playfairDisplay.variable,
  cormorantGaramond.variable,
  libreBaskerville.variable,
  lora.variable,
  ebGaramond.variable,
  amiri.variable,
  notoSansJavanese.variable,
  notoSerifBalinese.variable,
  notoSansSundanese.variable,
  notoSerifThai.variable,
  notoSerifDevanagari.variable,
  notoSerifSc.variable,
  notoSerifJp.variable,
  notoSerifKr.variable,
].join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
