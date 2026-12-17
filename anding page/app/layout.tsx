import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://usemarket.store"),
  title: {
    default: "usemarket — Get your Saturday back.",
    template: "%s | usemarket",
  },
  description:
    "Fresh market foodstuff and everyday essentials from Ibadan, Akure, and Sango Ota—picked with care and brought to your door, so you never have to fight market heat and traffic again.",
  applicationName: "usemarket",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      maxImagePreview: "large",
    },
  },
  openGraph: {
    type: "website",
    siteName: "usemarket",
    locale: "en_NG",
    url: "https://usemarket.store/",
    title: "usemarket — Get your Saturday back.",
    description:
      "Fresh market foodstuff and everyday essentials from Ibadan, Akure, and Sango Ota—picked with care and brought to your door.",
  },
  twitter: {
    card: "summary",
    title: "usemarket — Get your Saturday back.",
    description:
      "Fresh market foodstuff and everyday essentials from Ibadan, Akure, and Sango Ota—picked with care and brought to your door.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://usemarket.store/#organization",
      name: "USEMARKET LTD",
      alternateName: "usemarket",
      url: "https://usemarket.store/",
      logo: "https://usemarket.store/usemarket-logo.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Area 1, Providence Estate, Eleyele",
        addressLocality: "Ibadan",
        addressRegion: "Oyo State",
        addressCountry: "NG",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://usemarket.store/#website",
      url: "https://usemarket.store/",
      name: "usemarket",
      publisher: { "@id": "https://usemarket.store/#organization" },
      inLanguage: "en-NG",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
