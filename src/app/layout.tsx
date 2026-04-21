import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Madhumita — Premium Handcrafted Sarees",
    template: "%s | Madhumita",
  },
  description:
    "Discover exquisite handcrafted sarees — Banarasi Silk, Kanjivaram, Chanderi & more. Each piece is a testament to centuries of Indian weaving artistry.",
  keywords: [
    "premium sarees",
    "handcrafted sarees",
    "Banarasi silk",
    "Kanjivaram saree",
    "Indian luxury fashion",
    "designer sarees",
    "silk sarees online",
  ],
  openGraph: {
    title: "Madhumita — Premium Handcrafted Sarees",
    description:
      "Exquisite handcrafted sarees woven with centuries of Indian artistry.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
