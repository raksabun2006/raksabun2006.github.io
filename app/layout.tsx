import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/animations/PageTransition";
import { SITE_PROFILE } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_PROFILE.portfolioUrl),
  title: {
    default: `${SITE_PROFILE.brand} — ${SITE_PROFILE.fullName} | ${SITE_PROFILE.title}`,
    template: `%s | ${SITE_PROFILE.brand}`,
  },
  description:
    "Personal software engineering portfolio of Bun Raksa (RAKSA.DEV) — Backend Developer in Phnom Penh, Cambodia specializing in Java, Spring Boot, PostgreSQL, REST APIs, Docker, and AWS.",
  keywords: [
    "Bun Raksa",
    "RAKSA.DEV",
    "Backend Developer",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Spring Security",
    "PostgreSQL",
    "Next.js",
    "Laravel",
    "Flutter",
    "Phnom Penh",
    "Cambodia",
  ],
  authors: [{ name: SITE_PROFILE.fullName, url: SITE_PROFILE.githubUrl }],
  creator: SITE_PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_PROFILE.portfolioUrl,
    siteName: SITE_PROFILE.brand,
    title: `${SITE_PROFILE.brand} — ${SITE_PROFILE.fullName} | ${SITE_PROFILE.title}`,
    description:
      "Backend engineering, scalable APIs, relational databases, and modern digital architecture by Bun Raksa.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "RAKSA.DEV — Bun Raksa Backend Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_PROFILE.brand} — ${SITE_PROFILE.fullName}`,
    description:
      "Backend Developer & Software Engineer building reliable APIs and scalable systems.",
    images: ["/og-image.svg"],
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
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#0B0E17]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:border-[#0284C7] focus:bg-white focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#0284C7] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <PageTransition>
          <Navbar />
          <div id="main-content" className="flex-1">
            {children}
          </div>
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
