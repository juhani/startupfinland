import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const text = Inter({ subsets: ["latin"], variable: "--font-text" });
const display = Space_Grotesk({ subsets: ["latin"], weight: "700", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://startupfinland.com"),
  title: { default: "Startup Finland", template: "%s | Startup Finland" },
  description:
    "The key figures, national organisations and latest news of the Finnish startup ecosystem in one place.",
  openGraph: { siteName: "Startup Finland", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#00856b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
