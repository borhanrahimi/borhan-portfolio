import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description =
  "Borhan Rahimi is a software engineer born in Kuwait, rooted in Iran, and based in San Antonio, Texas. Observability, cloud, and software projects.";

// On Vercel this is the production domain; locally it falls back to localhost.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Borhan Rahimi | Software Engineer",
  description,
  keywords: [
    "Borhan Rahimi",
    "software engineer",
    "observability engineer",
    "platform engineer",
    "synthetic monitoring",
    "Azure",
    "GCP",
    "San Antonio",
  ],
  authors: [{ name: "Borhan Rahimi" }],
  creator: "Borhan Rahimi",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Borhan Rahimi | Software Engineer",
    description:
      "Born in Kuwait. Rooted in Iran. Shaped by the world. A software engineer in San Antonio, Texas.",
    type: "profile",
    images: [
      {
        url: "/og-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Portrait of Borhan Rahimi",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Borhan Rahimi | Software Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
};

// Sets the saved (or system) theme before the first paint, so the page never
// flashes the wrong colors. Kept tiny and inline on purpose.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg font-sans text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-bg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="content">{children}</main>
      </body>
    </html>
  );
}
