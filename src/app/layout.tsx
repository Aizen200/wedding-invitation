import type { Metadata, Viewport } from "next";
import { Courier_Prime, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";

const courier = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const gujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati",
  subsets: ["gujarati"],
});

export const metadata: Metadata = {
  title: "Himakshi & Jatan | 2nd February 2027",
  description: "Two souls, one harmony. You are invited to the wedding of Himakshi and Jatan.",
  // A private family invitation: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#491315" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${courier.variable} ${gujarati.variable}`}>
      <body>{children}</body>
    </html>
  );
}
