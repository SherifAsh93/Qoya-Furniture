import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import RevealObserver from "@/components/RevealObserver";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "QOYA Furniture — Crafted for the Refined Home",
    template: "%s | QOYA Furniture",
  },
  description:
    "QOYA offers premium neo-classical furniture collections for living rooms, bedrooms, and dining rooms. Visit our showrooms in Cairo.",
  keywords: ["luxury furniture", "furniture Cairo", "neo-classical furniture", "QOYA", "Egyptian furniture", "premium home decor"],
  openGraph: {
    title: "QOYA Furniture",
    description: "Neo-classical furniture for those who appreciate the art of living well.",
    type: "website",
    locale: "en_EG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
      </body>
    </html>
  );
}
