import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI × Data Engineer — Interactive 32-Week Roadmap",
  description:
    "Interactive study roadmap for developers transitioning into AI engineering and data engineering: 32 weeks, 6 portfolio projects, a 29-topic learning guide from ML basics to LLMs, RAG, OCR and agents, and 300+ verified videos, courses, books and papers — free-first.",
  keywords: [
    "AI engineer roadmap",
    "data engineering study plan",
    "LLM engineering",
    "MLOps",
    "learning tracker",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
