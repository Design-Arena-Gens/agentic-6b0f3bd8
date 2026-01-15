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
  title: "Agentic Resume Studio",
  description:
    "Interactive resume explorer showcasing product strategy, AI initiatives, and engineering leadership.",
  metadataBase: new URL("https://agentic-6b0f3bd8.vercel.app"),
  authors: [{ name: "Avery Collins" }],
  openGraph: {
    title: "Agentic Resume Studio",
    description:
      "Explore a dynamic portfolio blending product leadership, AI innovation, and full-stack execution.",
    url: "https://agentic-6b0f3bd8.vercel.app",
    siteName: "Agentic Resume Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Resume Studio",
    description:
      "Interactive resume experience for a product & AI strategist.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-slate-950">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 selection:bg-emerald-200 selection:text-emerald-900 dark:bg-slate-950 dark:text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
