
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.sushrud.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Sushrud Architecture Studio | Architecture & Design",
    template: "%s | Sushrud Architecture Studio",
  },

  description:
    "Sushrud Architecture Studio creates thoughtful architectural spaces and timeless interiors through purposeful design. Explore our architecture, design and project consultancy services.",

  applicationName: "Sushrud Architecture Studio",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Sushrud Architecture Studio",
    "architecture studio",
    "architects in Mumbai",
    "architecture firm in Mumbai",
    "architectural design",
    "interior design",
    "project management consultancy",
    "project evaluation",
    "architecture and interiors",
  ],

  authors: [
    {
      name: "Sushrud Architecture Studio",
    },
  ],

  creator: "Sushrud Architecture Studio",
  publisher: "Sushrud Architecture Studio",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Sushrud Architecture Studio",
    title: "Sushrud Architecture Studio | Architecture & Design",
    description:
      "Discover thoughtful architectural spaces, timeless interiors and design consultancy by Sushrud Architecture Studio.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sushrud Architecture Studio - Architecture and Design",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sushrud Architecture Studio | Architecture & Design",
    description:
      "Thoughtful architecture, timeless interiors and purposeful design by Sushrud Architecture Studio.",
    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "architecture",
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
      <body className="flex min-h-full flex-col">
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
