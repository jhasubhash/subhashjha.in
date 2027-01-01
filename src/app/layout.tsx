import type { Metadata } from "next";
import { Archivo, Fraunces, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Footer from "@/components/Footer";
import "./globals.css";
import "./site.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  axes: ["wdth"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Senior Computer Scientist at Adobe, working on distributed systems and AI model serving after six years on Photoshop. Also native apps, and writing about software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://subhashjha.in"),
  title: {
    template: "%s | Subhash Jha",
    default: "Subhash Jha, software engineer",
  },
  description,
  openGraph: {
    title: "Subhash Jha, software engineer",
    description,
    siteName: "Subhash Jha",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    types: {
      "application/rss+xml": "https://subhashjha.in/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.dataset.theme='dark'}else{document.documentElement.dataset.theme='light'}}catch(e){document.documentElement.dataset.theme='light'}try{var w=localStorage.getItem('postWidth');document.documentElement.dataset.postWidth=(w==='small'||w==='full')?w:'medium'}catch(e){document.documentElement.dataset.postWidth='medium'}})()`,
          }}
        />
      </head>
      <body>
        <div className="site-wrapper">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
