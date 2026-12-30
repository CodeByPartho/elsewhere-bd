import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ShortlistProvider } from "@/lib/shortlist";

export const metadata: Metadata = {
  metadataBase: new URL("https://elsewhere-bd.example"),
  title: {
    default: "Elsewhere Bangladesh | Study in India and Malaysia",
    template: "%s | Elsewhere Bangladesh",
  },
  description:
    "Explore study options in India and Malaysia with clear guidance, course discovery, university profiles, and planning resources for students in Bangladesh.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Elsewhere Bangladesh",
    title: "Elsewhere Bangladesh | Study in India and Malaysia",
    description:
      "Study-abroad guidance, course finder, university directory, and planning tools for students in Bangladesh.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elsewhere Bangladesh | Study in India and Malaysia",
    description:
      "Explore study options in India and Malaysia with guidance for students in Bangladesh.",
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
