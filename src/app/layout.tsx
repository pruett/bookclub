import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookClub - Track Your Reading Journey",
  description:
    "Discover your next favorite book, track your reading progress, and connect with fellow book lovers in our vibrant community.",
  keywords: [
    "books",
    "reading",
    "book club",
    "reading tracker",
    "book recommendations",
  ],
  authors: [{ name: "BookClub Team" }],
  openGraph: {
    title: "BookClub - Track Your Reading Journey",
    description:
      "Discover your next favorite book, track your reading progress, and connect with fellow book lovers.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
