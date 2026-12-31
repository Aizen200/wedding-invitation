import type { Metadata, Viewport } from "next";
import { Rasa, Rozha_One } from "next/font/google";
import "./globals.css";

const display = Rozha_One({ variable: "--font-rozha", subsets: ["latin"], weight: "400" });
// One family for both languages: Rasa draws Latin and Gujarati together.
const text = Rasa({ variable: "--font-rasa", subsets: ["latin", "gujarati"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Himakshi & Jatan | 2nd February 2027",
  description: "Two souls, one harmony. You are invited to the wedding of Himakshi and Jatan.",
  // A private family invitation: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#3a0d0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
