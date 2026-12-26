import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Newsreader, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileQuickDock } from "@/components/MobileQuickDock";
import { ScrollChrome } from "@/components/ScrollChrome";
import { SmoothScrollController } from "@/components/SmoothScrollController";
import { JsonLd, organizationSchema, SITE_URL, websiteSchema } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/config/site";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});
const archivoMonument = Archivo({
  variable: "--font-archivo-monument",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AIPaya | Digital Development & Creative Technology Agency",
    template: "%s | AIPaya",
  },
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    url: SITE_URL,
    title: "AIPaya | Digital Development & Creative Technology Agency",
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.defaultOgImage,
        width: 1280,
        height: 720,
        alt: "AIPaya Digital Development and Creative Technology Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIPaya | Digital Development & Creative Technology Agency",
    description:
      "Websites, web & mobile applications, desktop software, AI business automation, and AI video production.",
    images: [SITE_CONFIG.defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${archivoMonument.variable} ${newsreaderItalic.variable}`}>
      <body className={`${plusJakarta.className} flex min-h-screen flex-col bg-surface text-ink antialiased`}>
        <SmoothScrollController />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileQuickDock />
        <ScrollChrome />

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
