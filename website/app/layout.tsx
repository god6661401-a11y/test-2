import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Salon Dubai | Premium Hair & Beauty Services in Dubai",
  description: "Experience luxury hair styling, coloring, manicures & more at Salon Dubai. Book your appointment today and transform your look with our expert stylists.",
  keywords: ["salon dubai", "hair salon", "beauty services", "manicure", "hair coloring", "dubai"],
  authors: [{ name: "Salon Dubai" }],
  openGraph: {
    title: "Salon Dubai | Premium Hair & Beauty Services",
    description: "Transform your look with Dubai's finest hair and beauty experts. Book your appointment today!",
    url: "https://salondubai.com",
    // @ts-ignore
    siteName: "Salon Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salon Dubai | Premium Hair & Beauty Services",
    description: "Transform your look with Dubai's finest hair and beauty experts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#006D77",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              "name": "Salon Dubai",
              "description": "Premium hair and beauty services in Dubai",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dubai",
                "addressCountry": "AE"
              },
              "telephone": "+971-50-123-4567",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className={outfit.className}>
        {children}
      </body>
    </html>
  );
}
