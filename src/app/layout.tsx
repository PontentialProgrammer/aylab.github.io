import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";

import ThemeProvider from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "@/app/globals.css";

/* ── Modern Font System ── */

const headline = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-headline",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500"],
});

/* ── Metadata ── */

export const metadata: Metadata = {
  title: {
    default: "AY.LAB",
    template: "%s — AY.LAB",
  },
  description:
    "Ayotomiwa Oyewumi — Builder, engineer, and writer exploring systems, machine learning, and craft.",
  metadataBase: new URL("https://aylab.dev"),
  openGraph: {
    title: "AY.LAB",
    description:
      "Ayotomiwa Oyewumi — Builder, engineer, and writer exploring systems, machine learning, and craft.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AY.LAB",
    description:
      "Ayotomiwa Oyewumi — Builder, engineer, and writer exploring systems, machine learning, and craft.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVars = [
    headline.variable,
    body.variable,
    jetbrains.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      className={`dark ${fontVars}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("aylab-theme");if(t==="light"){document.documentElement.classList.remove("dark")}else{document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh bg-[var(--bg)] text-[var(--fg)] antialiased transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
