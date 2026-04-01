import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "purrfect.directory | Every corner of Web3. One place.",
  description: "The comprehensive Web3 directory with rankings, comparisons, and collector leaderboards. Discover exchanges, NFTs, games, metaverses, and more.",
  openGraph: {
    title: "purrfect.directory | Every corner of Web3. One place.",
    description: "The comprehensive Web3 directory with rankings, comparisons, and collector leaderboards.",
    url: "https://purrfect.directory",
    siteName: "purrfect.directory",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "purrfect.directory | Every corner of Web3. One place.",
    description: "The comprehensive Web3 directory with rankings, comparisons, and collector leaderboards.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cosmic-black text-cosmic-white pt-16">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
