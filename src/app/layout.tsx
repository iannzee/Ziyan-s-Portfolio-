import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal","italic"] });

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ziyanportfolio.vercel.app"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "Ziyan Patel — Applied AI / Machine Learning Engineer",
  description:
    "Final-year CSE student in Hyderabad, India, open to ML/AI internships. Flagship KnightLearn AI is live and free; plus RAG, forecasting, and NLP projects with public repos.",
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
    url: "https://ziyanportfolio.vercel.app/",
    siteName: "Ziyan Patel — Portfolio",
    locale: "en_IN",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Ziyan Patel — Applied AI / ML Engineer, Hyderabad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ziyan Patel — Applied AI / Machine Learning Engineer",
    description: "Hyderabad, India. Open to ML/AI internships. Flagship: KnightLearn AI, live and free.",
    images: ["/og.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} ${newsreader.variable}`}>
      <body><script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('zen-intro-seen')==='1')document.documentElement.dataset.introSeen='1'}catch(e){}" }} />{children}</body>
    </html>
  );
}
