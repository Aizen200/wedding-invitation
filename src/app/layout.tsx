import type { Metadata, Viewport } from "next";
import { Courier_Prime, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";

// The same two families as the printed e-vite.
const courier = Courier_Prime({ variable: "--font-courier", subsets: ["latin"], weight: ["400", "700"] });
const italic = Courier_Prime({ variable: "--font-courier-italic", subsets: ["latin"], weight: "400", style: "italic", preload: false });
const gujarati = Noto_Sans_Gujarati({ variable: "--font-gujarati", subsets: ["gujarati"] });

export const metadata: Metadata = {
  title: "Himakshi & Jatan | 2nd February 2027",
  description: "Two souls, one harmony. You are invited to the wedding of Himakshi and Jatan.",
  // A private family invitation: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#3a0d0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${courier.variable} ${italic.variable} ${gujarati.variable}`}>
      <body>{children}</body>
    </html>
  );
}
