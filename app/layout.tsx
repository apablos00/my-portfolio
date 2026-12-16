import type { Metadata } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Alejandro Pablos Sánchez · Startup founder, AI product builder",
  description:
    "Founder of EksamenBoost and AI product builder based in Oslo. MSc Entrepreneurship & Innovation at UiO. Computer Vision researcher, data consultant, startup advisor at iHub & StartupLab.",
  keywords: ["AI", "Innovation", "Oslo", "Norway", "Entrepreneurship", "Computer Vision", "Machine Learning", "Data", "Portfolio", "UiO", "NTNU"],
  authors: [{ name: "Alejandro Pablos Sánchez" }],
  openGraph: {
    title: "Alejandro Pablos Sánchez · Startup founder, AI product builder",
    description: "AI practitioner and innovation builder based in Oslo.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} ${newsreader.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
