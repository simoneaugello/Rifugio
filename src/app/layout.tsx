import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google"; // Import Lora
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-serif", style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: "Il Vagabondo - Rifugio & Pensione per Animali",
  description: "Adozioni responsabili, pensione e amore per i nostri amici a quattro zampe.",
  icons: {
    icon: "/img/global/logo.png",
    shortcut: "/img/global/logo.png",
    apple: "/img/global/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <link rel="icon" href="/img/global/logo.png?v=2" type="image/png" sizes="32x32" />
        <link rel="shortcut icon" href="/img/global/logo.png?v=2" />
        <link rel="apple-touch-icon" href="/img/global/logo.png?v=2" />
      </head>
      <body className={`${inter.variable} ${lora.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
