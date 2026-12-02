import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.travelza.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Travelza — Visa & Travel Consultancy",
    template: "%s | Travelza",
  },
  description:
    "Personal visa consultancy for the UK, Saudi Arabia and Turkey. We prepare, check and submit your application — honest guidance, clear pricing, no false promises.",
  keywords: [
    "visa consultancy",
    "UK visa",
    "Saudi Arabia visa",
    "Turkey visa",
    "travel consultancy",
    "visa application help",
    "document review",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Travelza",
    title: "Travelza — Visa & Travel Consultancy",
    description:
      "Personal visa consultancy for the UK, Saudi Arabia and Turkey. We prepare, check and submit your application.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travelza — Visa & Travel Consultancy",
    description:
      "Personal visa consultancy for the UK, Saudi Arabia and Turkey. We prepare, check and submit your application.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
