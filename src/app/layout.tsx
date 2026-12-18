import type { Metadata, Viewport } from "next";
import { Poppins, Public_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { business } from "@/lib/business";
import { siteJsonLd } from "@/lib/schema";
import { siteLive, siteUrl } from "@/lib/site";
import "./globals.css";

// Fonts are downloaded at build time and served from this site; the browser makes no requests to Google.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Plumber in Bucks County, Philadelphia & NJ | ${business.brand}`,
    template: `%s | ${business.brand}`,
  },
  description: `${business.brand}, plumber in Bucks County, Philadelphia & NJ. Text a photo of the leak or clog and we'll tell you what it is. ${business.thumbtack.rating} from ${business.thumbtack.reviewCount} reviews on Thumbtack.`,
  // Closed to search until SITE_LIVE=true is set at launch (src/lib/site.ts).
  robots: siteLive ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: business.brand, locale: "en_US" },
};

export const viewport: Viewport = {
  themeColor: "#0d2532",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${publicSans.variable}`}>
      <body>
        <JsonLd data={siteJsonLd()} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
