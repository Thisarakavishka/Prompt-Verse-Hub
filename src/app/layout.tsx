import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | PromptVerse",
    default: "PromptVerse - AI Prompt Gallery",
  },
  description:
    "Discover, share, and create with the best AI image prompts. The open gallery for AI artists and curious fans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-sans antialiased bg-white text-neutral-900`}
      >
        <Navbar />
        <main className="flex min-h-screen flex-col items-center pt-28">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
