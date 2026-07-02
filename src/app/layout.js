import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "RankRise SEO - Boost Your Business Visibility Online",
  description:
    "RankRise SEO is a leading SEO agency helping businesses grow with data-driven search engine optimization, content marketing, and digital strategy. Get a free SEO audit today.",
  keywords:
    "SEO agency, search engine optimization, digital marketing, content marketing, SEO services, Google rankings, keyword research",
  openGraph: {
    title: "RankRise SEO - Boost Your Business Visibility Online",
    description:
      "Leading SEO agency helping businesses grow with data-driven search engine optimization and digital strategy.",
    url: "https://rankrise-seo.com",
    siteName: "RankRise SEO",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}