import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ShortlistProvider } from "@/lib/shortlist";
import { SITE_CONFIG } from "@/lib/content";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f4ee",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default: "Elsewhere Bangladesh | Study in India & Malaysia — 100 Verified Universities",
    template: "%s | Elsewhere Bangladesh",
  },
  description:
    "Independent international education advisory in Dhaka helping Bangladeshi students compare 100 verified universities, 60 programs, scholarships, and BDT study budgets across India and Malaysia.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.fullName,
    title: "Elsewhere Bangladesh | Study in India & Malaysia",
    description:
      "Compare 100 verified Indian and Malaysian universities, 60 programs, ICCR & MIS scholarships, and BDT budgets for students in Bangladesh.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elsewhere Bangladesh | Study in India & Malaysia",
    description:
      "100 verified universities, 60 programs, scholarships, and visa guides for Bangladeshi students.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ShortlistProvider>
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <SiteHeader />
          <div id="main-content">{children}</div>
          <SiteFooter />
        </ShortlistProvider>
      </body>
    </html>
  );
}
