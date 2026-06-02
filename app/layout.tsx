import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "smart curtains",
    "motorized curtains",
    "motorized blinds",
    "smart blinds",
    "home automation",
    "luxury home automation",
    "automated window treatments",
    "AUTOBREZ",
    "smart home India",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  category: "Home Automation",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/og/autobrez-og.svg",
        width: 1200,
        height: 630,
        alt: "AUTOBREZ — Premium Smart Motorized Curtains & Blinds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og/autobrez-og.svg"],
    creator: "@autobrez",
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
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

/** JSON-LD structured data — Organization, Product & FAQ for rich results. */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.linkedin,
          siteConfig.social.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "Product",
        name: "AUTOBREZ Smart Motorized Curtains & Blinds",
        brand: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Whisper-quiet smart motorized curtains and blinds with app, voice, and scene control, engineered for luxury homes.",
        category: "Home Automation",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "1280",
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: "24999",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${siteConfig.url}/#organization` },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do AUTOBREZ curtains work with Alexa and Google Home?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. AUTOBREZ integrates natively with Alexa, Google Home, Apple HomeKit, and Matter, plus app and remote control.",
            },
          },
          {
            "@type": "Question",
            name: "What warranty does AUTOBREZ offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every AUTOBREZ installation includes a 5-year motor warranty with lifetime priority service support.",
            },
          },
          {
            "@type": "Question",
            name: "Can existing curtains be automated?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In most cases, yes. Our consultants assess your windows and recommend retrofit or bespoke track solutions during a complimentary consultation.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be injected as raw JSON for crawlers.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <JsonLd />
        <a
          href="#consultation"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-900"
        >
          Skip to consultation form
        </a>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
