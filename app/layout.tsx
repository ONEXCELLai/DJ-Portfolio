import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DJ NEXUS | Official Portfolio",
  description: "Professional DJ & Music Producer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#050505] text-white antialiased overflow-x-hidden flex flex-col min-h-screen`}>
        <Navbar />
        
        {/* pt-20 ඉවත් කරන ලදී. දැන් content එක Navbar එක යටින් පටන් ගනී */}
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}