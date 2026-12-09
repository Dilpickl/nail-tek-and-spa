import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bodoni_Moda, Cormorant_Garamond, Inter, Manrope } from "next/font/google";

import { SiteTracker } from "@/components/analytics/SiteTracker";
import { business } from "@/lib/config/salonData";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd, salonJsonLd } from "@/lib/seo";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

/** Public-site fonts (the admin keeps Inter / Cormorant). */
const display = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.name} — ${business.tagline}`,
    template: `%s | ${business.name}`,
  },
  description: business.footerDescription,
  applicationName: business.name,
  appleWebApp: {
    capable: true,
    title: `${business.name} Admin`,
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: `${business.name} | Nail Salon in ${business.locationLabel}`,
    description: business.footerDescription,
    type: "website",
    siteName: business.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets scroll-reveal styles hide content only when JS can reveal it again. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js='1'" }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <JsonLd data={salonJsonLd()} />
        <SiteTracker />
        <SiteChrome>
          <main className="flex-1">{children}</main>
        </SiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
