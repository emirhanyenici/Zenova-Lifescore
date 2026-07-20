import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zenovaapp.com"),
  title: {
    default: "Zenova LifeScore — Your health, in one score",
    template: "%s · Zenova LifeScore",
  },
  description:
    "Zenova LifeScore turns your steps, sleep, nutrition, and recovery into one daily score — with an AI coach and photo-based food logging to help you improve it.",
  openGraph: {
    title: "Zenova LifeScore",
    description:
      "Your health, in one score. AI coaching, photo food logging, and Apple Health / Health Connect sync.",
    url: "https://zenovaapp.com",
    siteName: "Zenova LifeScore",
    type: "website",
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
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
