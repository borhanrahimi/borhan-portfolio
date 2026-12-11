import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import { links } from "@/content/site";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description =
  "Borhan Rahimi is a software engineer in San Antonio, Texas, focused on observability and full-stack web apps. Born in Kuwait, rooted in Iran. Open to full-time roles.";

const shareImage = {
  url: "/og-portrait.jpg",
  width: 1200,
  height: 630,
  alt: "Portrait of Borhan Rahimi",
};

// Tells search engines who this page is about (schema.org Person).
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Borhan Rahimi",
  jobTitle: "Software Engineer",
  url: siteUrl,
  image: `${siteUrl}/portrait.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Antonio",
    addressRegion: "TX",
    addressCountry: "US",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The University of Texas at San Antonio",
  },
  knowsAbout: [
    "Observability",
    "Full-stack web development",
    "Performance",
    "Testing",
  ],
  sameAs: [links.github, links.linkedin],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Borhan Rahimi | Software Engineer",
  description,
  keywords: [
    "Borhan Rahimi",
    "software engineer",
    "observability engineer",
    "full-stack developer",
    "platform engineer",
    "synthetic monitoring",
    "Azure",
    "GCP",
    "San Antonio",
  ],
  authors: [{ name: "Borhan Rahimi" }],
  creator: "Borhan Rahimi",
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Borhan Rahimi | Software Engineer",
    description:
      "Born in Kuwait. Rooted in Iran. Shaped by the world. A software engineer in San Antonio, Texas.",
    type: "profile",
    url: "/",
    siteName: "Borhan Rahimi",
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Borhan Rahimi | Software Engineer",
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
};

/** True only when Vercel builds the site (VERCEL is set to "1" there). */
const onVercel = process.env.VERCEL === "1";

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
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
        {/* Visits and real-world speed, no cookies (ADR 0024). Their scripts are
            served only by Vercel, so local builds leave them out. */}
        {onVercel && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
