import type { Metadata } from "next";
import { Cormorant_Garamond, Caveat, Lora } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"], variable: "--serif" });
const hand = Caveat({ subsets: ["latin"], variable: "--hand" });
const body = Lora({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = { title: "A Little World of Anuradha ❤️", robots: { index: false } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${hand.variable} ${body.variable}`}>
      <body className="bg-ivory font-body text-brown">{children}</body>
    </html>
  );
}
