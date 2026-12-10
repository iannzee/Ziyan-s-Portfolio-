import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ziyan Patel — Applied AI / Machine Learning Engineer",
  description:
    "Final-year CSE student building AI applications in Python — LLM apps with RAG, tool-calling agents, and NLP pipelines — plus classical ML projects in forecasting and classification.",
  keywords: [
    "Ziyan Patel",
    "Applied AI Engineer",
    "Machine Learning Engineer",
    "RAG",
    "LLM",
    "NLP",
    "Time-Series Forecasting",
    "Osmania University",
  ],
  authors: [{ name: "Ziyan Patel", url: "https://github.com/iannzee" }],
  openGraph: {
    title: "Ziyan Patel — Applied AI / Machine Learning Engineer",
    description:
      "RAG assistants, tool-routing agents, demand forecasting, and resume screening — all built in Python.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
