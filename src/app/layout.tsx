import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google"; // Import Lora
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-serif", style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: "Il Vagabondo - Rifugio & Pensione per Animali",
  description: "Adozioni responsabili, pensione e amore per i nostri amici a quattro zampe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${inter.variable} ${lora.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
