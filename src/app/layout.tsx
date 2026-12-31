import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Script from "next/script";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import MetaPixel, { MetaPixelNoscript } from "@/components/analytics/MetaPixel";
import MetaPixelPageView from "@/components/analytics/MetaPixelPageView";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Muay Thai & Self-Defense in Helena, MT | Kaos Muay Thai",
  description:
    "Train Muay Thai, self-defense, and conditioning at Kaos Muay Thai in Helena, MT. Build fitness and confidence. No experience required. Start training today.",
  openGraph: {
    title: "Kaos Muay Thai | Muay Thai & Self-Defense in Helena, MT",
    description:
      "Muay Thai. Self-Defense. Real Training. Coach-led classes in Helena, Montana. No experience required. Start training today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <head>
        <GoogleAnalytics />
        <MetaPixel />
      </head>
      <body className={`${inter.className} antialiased`}>
        <MetaPixelNoscript />
        <MetaPixelPageView />
        {children}
        <Script src="https://app.gymdesk.com/js/widgets.js" />
      </body>
    </html>
  );
}
