
import type { Metadata } from "next";
import { Fraunces, DM_Sans, Pinyon_Script } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Interactions from "@/components/Interactions";
import { BRAND } from "@/lib/config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const siteUrl = "https://gp-herbal-latest.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: `${BRAND.name} | Herbal Personal Care`,
    template: `%s | ${BRAND.name}`,
  },

  description:
    "Handmade herbal soaps, shampoos, face packs, facial kits, oils and creams, lovingly made in small batches in Abohar, Punjab.",

  verification: {
    google: "tLpRtjMZE5Gk4guuJAalJtSqKn5qV3iIDQS-Ha1TZws",
  },

  other: {
    "msvalidate.01": "B7F85EE643747DD9A3D679386C1E8BCD",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND.name,
    title: `${BRAND.name} | Herbal Personal Care`,
    description:
      "Pure herbs, gentle hands. Discover handmade herbal personal care products from Abohar, Punjab.",
    images: [
      {
        url: "/images/logo.webp",
        width: 1119,
        height: 708,
        alt: "GP Herbal Homemade Products logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Herbal Personal Care`,
    description:
      "Handmade herbal personal care products from Abohar, Punjab.",
    images: ["/images/logo.webp"],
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
      className={`${fraunces.variable} ${dm.variable} ${pinyon.variable}`}
    >
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Interactions />
      </body>
    </html>
  );
}
