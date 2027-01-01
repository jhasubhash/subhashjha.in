import { Inter } from "next/font/google";

// Posts are typeset in Inter; the rest of the site uses Archivo.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-reading",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return <div className={`post-page ${inter.variable}`}>{children}</div>;
}
