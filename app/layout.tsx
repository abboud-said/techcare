import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { company } from "@/data/company";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "iPhone reparation Stockholm — skärmbyte & batteribyte | TechCare",
    template: `%s | ${company.name}`,
  },
  description:
    "Laga din iPhone i Stockholm. Skärmbyte, batteribyte och laddport till fasta priser — oftast klart samma dag. Södermalm, Östgötagatan 29B. Ring 076-063 61 63.",
  keywords: [
    "iphone reparation stockholm",
    "skärmbyte iphone",
    "batteribyte iphone",
    "mobilreparation stockholm",
    "laga iphone södermalm",
    "dator & mobil service",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: company.siteUrl,
    siteName: company.name,
    title: "iPhone reparation i Stockholm — fasta priser | TechCare",
    description:
      "Skärmbyte, batteribyte och laddport till fasta priser. Oftast klart samma dag. Östgötagatan 29B, Stockholm.",
    images: [{ url: "/logo.png", width: 1200, height: 301, alt: company.name }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StructuredData />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
