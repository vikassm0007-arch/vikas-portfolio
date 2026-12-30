import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/content";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vikassm0007-arch.github.io"),
  title: `${personalInfo.name} | ${personalInfo.title}`,
  description: `${personalInfo.headline} ${personalInfo.heroDescription}`,
  keywords: [
    "Vikas S Mirji",
    "Computer Science Engineer",
    "Python Developer",
    "AI/ML",
    "Machine Learning",
    "Full-Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.github }],
  creator: personalInfo.name,
  openGraph: {
    title: `${personalInfo.name} — ${personalInfo.title}`,
    description: personalInfo.heroDescription,
    url: personalInfo.github,
    siteName: `${personalInfo.name} Portfolio`,
    images: [
      {
        url: personalInfo.heroPhoto,
        width: 960,
        height: 1280,
        alt: personalInfo.name,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} — ${personalInfo.title}`,
    description: personalInfo.heroDescription,
    images: [personalInfo.heroPhoto],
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
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${playfair.variable} dark`}>
      <body className="bg-[#050507] text-white font-body min-h-screen antialiased selection:bg-violet-brand selection:text-white">
        {children}
      </body>
    </html>
  );
}
