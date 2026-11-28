import type { Metadata } from "next";
import { Figtree, Inter } from "next/font/google";
import { CampaignBar } from "@/components/campaign/CampaignBar";
import { BelgeStrip } from "@/components/campaign/BelgeStrip";
import { CampaignPopup } from "@/components/campaign/CampaignPopup";
import { MobileCampaignBar } from "@/components/campaign/MobileCampaignBar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { Header } from "@/components/Header";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} · Etimesgut / Ankara`,
    template: `%s · ${site.name}`,
  },
  description:
    "Anaşehir Koleji — Etimesgut Bağlıca’da kreş, anaokulu, ilkokul ve ortaokul. Gelecek burada başlar.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Anaşehir Koleji okul binası" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${inter.variable} ${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-panel focus:px-4 focus:py-2"
        >
          İçeriğe atla
        </a>
        <CampaignBar />
        <Header />
        <BelgeStrip />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <MobileCampaignBar />
        <CampaignPopup />
        <CookieBanner />
      </body>
    </html>
  );
}
