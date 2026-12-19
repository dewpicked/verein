import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Footer, Header } from "../components/site";
import { studio } from "../content/studio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  title: { default: "Dewpicked — Independent roleplaying experiences", template: "%s | Dewpicked" },
  description: studio.description,
  openGraph: {
    title: "Dewpicked",
    siteName: "Dewpicked",
    description: studio.description,
    type: "website",
    images: [{ url: studio.image, alt: "A bare tree in a misty woodland." }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
