import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "../components/header";
import { Footer } from "../components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hearsay Extraction Assistant",
  description: "Tool to extract chat date for legal purposes.",
  // icons: {
  //   icon: "/hearsay-logo.svg",
  //   shortcut: "/hearsay-logo.ico",
  //   apple: "/hearsay-logo.svg",
  // }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen`}
      >
        <Header />
        <main className="flex h-[85%] items-center justify-center font-sans">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
