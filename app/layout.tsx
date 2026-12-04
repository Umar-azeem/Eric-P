import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import NavigationMenuDemo from "./components/NavigationMenuDemo";
import { site } from "./data/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: site.seoTitle,
    template: `%s | ${site.name}, ${site.title}`,
  },
  description: site.seoDescription,
  keywords: [
    ...site.keywords,
    site.name,
    "Loan Originator",
    "NMLS 1691120",
    "Philadelphia mortgage",
    "VA home loans",
    "first-time home buyer",
    "divorce mortgage",
    "mortgage refinance",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  applicationName: `${site.name} Mortgage`,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${site.name} | ${site.title}`,
    title: site.seoTitle,
    description: site.seoDescription,
  },
  twitter: {
    card: "summary",
    title: site.seoTitle,
    description: site.seoDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#470000",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: `${site.name}, ${site.title}`,
  description: site.seoDescription,
  telephone: "+1-603-817-6004",
  email: site.email.display,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Philadelphia",
    addressRegion: "PA",
    postalCode: "19103",
    addressCountry: "US",
  },
  sameAs: [site.social.linkedin, site.social.facebook, site.social.zillow],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background p-1 md:p-3">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NavigationMenuDemo />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
