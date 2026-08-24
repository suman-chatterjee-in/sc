import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  title: {
    default: "Suman | Business Consultant, Career Strategist & Designer",
    template: "%s | Suman",
  },
  description:
    "Strategic solutions, building careers, creating brands. Business consulting, career strategy, resume writing, brand and web design.",
  keywords: [
    "Business Consulting",
    "Career Consulting",
    "Resume Writing",
    "Logo Design",
    "Web Design",
  ],
  openGraph: {
    title: "Strategic Solutions. Building Careers. Creating Brands.",
    description: "Business Consultant, Career Strategist, Resume Writer, and Designer.",
    url: SITE_URL,
    siteName: "Suman",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strategic Solutions. Building Careers. Creating Brands.",
    description: "Business Consultant, Career Strategist, Resume Writer, and Designer.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} h-full`}>
      <body className="bg-bg font-body text-text-primary flex min-h-full flex-col antialiased">
        <a
          href="#main-content"
          className="bg-accent text-bg focus-visible:outline-bg sr-only z-50 rounded-sm px-4 py-3 text-sm font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
