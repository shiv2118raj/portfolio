import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";
import { portfolio, seoData } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07090f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(seoData.siteUrl),
  title: seoData.title,
  description: seoData.description,
  keywords: [...seoData.keywords],
  authors: [{ name: portfolio.name, url: portfolio.social.github }],
  creator: portfolio.name,
  alternates: {
    // TODO: Set NEXT_PUBLIC_SITE_URL in Vercel to generate your production canonical URL
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: seoData.title,
    description: seoData.description,
    siteName: `${portfolio.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: seoData.title,
    description: seoData.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.name,
    jobTitle: "Co-founder & CEO of werbAi.com | Information Science Engineer & Full-Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: portfolio.company.name,
      url: portfolio.company.url,
    },
    email: portfolio.email,
    telephone: `+91${portfolio.phone}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [portfolio.social.github, portfolio.social.linkedin],
    url: seoData.siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#07090f] font-sans text-slate-200 antialiased selection:bg-teal-400/25 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
          >
            Skip to main content
          </a>
          <ScrollProgress />
          <AnimatedBackground />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
