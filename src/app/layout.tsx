import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/lib/language-context";
import { Navbar } from "@/components/navbar";
import { Providers } from "@/app/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LAFONDATION",
    template: "%s | LAFONDATION",
  },
  description: "Financial support, guidance and connections for individuals ready to learn, build and create change.",
  metadataBase: process.env.NEXTAUTH_URL ? new URL(process.env.NEXTAUTH_URL) : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lafondation.org",
    siteName: "LAFONDATION",
    title: "LAFONDATION",
    description: "Financial support, guidance and connections for individuals ready to learn, build and create change.",
    images: [
      {
        url: "/images/logo-primary.png.jfif",
        width: 1200,
        height: 630,
        alt: "LAFONDATION Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LAFONDATION",
    description: "Financial support, guidance and connections for individuals ready to learn, build and create change.",
    images: ["/images/logo-primary.png.jfif"],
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh font-sans`}
      >
        <Providers>
          <LanguageProvider>
            <Navbar />
            {children}
          </LanguageProvider>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
