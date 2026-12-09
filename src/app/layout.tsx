import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Borhan Rahimi | Observability & Software Engineer",
  description:
    "Portfolio of Borhan Rahimi, an Observability Platform Engineering intern at Costco IT building reliable platforms and full-stack applications.",
  keywords: [
    "Borhan Rahimi",
    "observability engineer",
    "platform engineer",
    "software engineer",
    "Dynatrace",
    "DQL",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Borhan Rahimi" }],
  creator: "Borhan Rahimi",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Borhan Rahimi | Observability & Software Engineer",
    description:
      "Observability, platform engineering, and full-stack software projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-ink antialiased">
        <Nav />
        <main id="content">{children}</main>
      </body>
    </html>
  );
}
