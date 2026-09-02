import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://energy-ympc.vercel.app"),
  title: `${siteConfig.name} (${siteConfig.cohort}) | Young Professional Mentoring Circle`,
  description: siteConfig.heroSubtext,
  openGraph: {
    title: `${siteConfig.name} (${siteConfig.cohort}) | Industry Leading Mentoring`,
    description: siteConfig.heroSubtext,
    images: ["/images/hero-logo.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
