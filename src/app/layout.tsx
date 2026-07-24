import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NexusBlog - Full-Stack Blogging Platform",
  description: "A premium blogging platform with rich aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Navbar />
        <main className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
