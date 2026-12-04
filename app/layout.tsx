import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import { business, siteUrl } from "@/lib/site";
import "./globals.css";

/*
 * Sinhala Unicode fonts supplied in /assets (Pushpananda Ekanayake designs),
 * subset to WOFF2 by `npm run fonts`. Each ships a single Regular weight, so
 * Ganganee Uni (a naturally heavy face) is registered as the bold companion:
 * the browser picks it for weights 600–900 instead of faking bold.
 */
const sinhalaText = localFont({
  src: [
    { path: "./fonts/MalithiUni-Regular.woff2", weight: "100 500", style: "normal" },
    { path: "./fonts/GanganeeUni-Regular.woff2", weight: "600 900", style: "normal" },
  ],
  variable: "--font-si-text",
  display: "swap",
  adjustFontFallback: false,
  // Malithi draws small on its em-square; scale it so body text stays comfortably legible.
  declarations: [{ prop: "size-adjust", value: "114%" }],
  fallback: ["Iskoola Pota", "Sinhala Sangam MN", "sans-serif"],
});

const sinhalaDisplay = localFont({
  src: [
    { path: "./fonts/AbhayaUni-Regular.woff2", weight: "100 500", style: "normal" },
    { path: "./fonts/GanganeeUni-Regular.woff2", weight: "600 900", style: "normal" },
  ],
  variable: "--font-si-head",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Iskoola Pota", "Sinhala MN", "serif"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "ආසිරි වෙද මැදුර | Asiri Weda Medura – Ayurvedic Medical Centre";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: business.descriptionSi,
  keywords: [
    "ආසිරි වෙද මැදුර",
    "Asiri Weda Medura",
    "ආයුර්වේද",
    "Ayurveda",
    "Ayurvedic medical centre",
    "Medawachchiya",
    "මැදවච්චිය",
    "Kanadarawa",
    "කනදරාව",
    "Sri Lanka",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "si_LK",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: `${business.nameSi} | ${business.nameEn}`,
    title,
    description: business.descriptionSi,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Asiri Weda Medura – Ayurvedic Medical Centre" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: business.descriptionSi,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#132A13",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint:
 *  - marks JS as available (enables scroll-reveal start states)
 *  - shows the intro only on the first visit of the browser session
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;try{if(sessionStorage.getItem('asiri-intro')){d.setAttribute('data-intro','skip');return}sessionStorage.setItem('asiri-intro','1')}catch(e){}if(!rm)d.classList.add('intro-active')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="si"
      suppressHydrationWarning
      className={`${sinhalaText.variable} ${sinhalaDisplay.variable} ${playfair.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
