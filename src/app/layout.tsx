import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans antialiased bg-white text-neutral-900`}>
        <Navbar /> 
        <main className="flex min-h-screen flex-col items-center pt-28"> 
          {children}
        </main>
        <Footer /> 
      </body>
    </html>
  );
}