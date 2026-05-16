import { Instrument_Serif, JetBrains_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Neel Patel — AI Systems Engineer",
  description:
    "I build the infrastructure underneath agentic AI — retraining pipelines, evaluation harnesses, retrieval runtimes. MLOps @ Boehringer Ingelheim, M.S. AI @ Drexel.",
  authors: [{ name: "Neel Patel" }],
  keywords: [
    "Neel Patel",
    "AI engineer",
    "MLOps",
    "agentic AI",
    "RAG",
    "Boehringer Ingelheim",
    "Drexel",
    "Philadelphia",
  ],
  openGraph: {
    title: "Neel Patel — AI Systems Engineer",
    description: "Production agentic AI, retraining pipelines, evaluation harnesses.",
    type: "website",
    siteName: "Neel Patel",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neel Patel — AI Systems Engineer",
    description: "Production agentic AI, retraining pipelines, evaluation harnesses.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0a08" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable} ${interTight.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
