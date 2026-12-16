import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Big_Shoulders_Display, Newsreader } from "next/font/google";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import "./globals.css";

const shoulders = Big_Shoulders_Display({
  subsets: ["latin"],
  variable: "--font-shoulders",
  display: "swap",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "The Backyard - Wood-fired kitchen and garden bar",
  description:
    "Wood-fired food, cold drinks and a garden out back. Open Tuesday to Sunday in the Downtown District. Book a table online.",
  keywords: ["restaurant", "wood-fired", "garden", "dinner", "brunch", "reservations", "The Backyard"],
  openGraph: {
    title: "The Backyard",
    description: "Wood-fired food, cold drinks and a garden out back.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Backyard",
    description: "Wood-fired food, cold drinks and a garden out back.",
  },
};

export const viewport: Viewport = {
  themeColor: "#bfd5dc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${shoulders.variable} ${newsreader.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
