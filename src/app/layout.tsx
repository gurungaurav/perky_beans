import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Perky Beans Cafe | Best Cafe in Pokhara",
  description:
    "Specialty coffee, homemade pastries & stunning Fewa Lake views at Perky Beans - Pokhara's coziest specialty coffee shop. Open daily from 7:30AM-8:30PM for breakfast, lunch and drinks.",
  keywords: [
    "Perky Beans Pokhara",
    "best coffee Lakeside Pokhara",
    "Pokhara cafe with mountain view",
    "specialty coffee Nepal",
    "Fewa Lake cafe",
    "where to drink coffee Pokhara",
    "tourist cafe Pokhara Nepal",
    "breakfast spot Lakeside",
    "cozy cafe Nepal",
    "Annapurna view coffee shop",
    "Pokhara lakeside restaurants",
    "Himalayan view cafe",
    "best brunch Pokhara",
    "coffee with mountain views Nepal",
    "Pokhara tourist attractions",
  ],
  authors: [{ name: "Perky Beans Cafe Team" }],
  metadataBase: new URL("https://www.perkybeanscafe.com"),
  openGraph: {
    title: "Perky Beans Cafe | Best Cafe in Pokhara",
    description:
      "Pokhara's favorite specialty coffee shop with Annapurna mountain views. Enjoy our handcrafted drinks, homemade food and the best lakeside atmosphere in Nepal's adventure capital.",
    url: "https://www.perkybeanscafe.com",
    siteName: "Perky Beans Cafe",
    images: [
      {
        url: "/images/og-perky-beans.jpg",
        width: 1200,
        height: 630,
        alt: "Perky Beans Cafe with Annapurna mountain range and Fewa Lake views in Pokhara, Nepal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "Perky Beans Cafe | Best Cafe in Pokhara",
  //   description:
  //     "Experience Nepal's finest coffee with Annapurna mountain views at Perky Beans Cafe in Lakeside Pokhara. Homemade pastries, breakfast, and sunset drinks.",
  //   images: ["/images/twitter-perky-beans.jpg"],
  // },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
  alternates: {
    canonical: "https://www.perkybeanscafe.com",
    languages: {
      "en-US": "https://www.perkybeanscafe.com",
      "ne-NP": "https://www.perkybeanscafe.com/ne",
    },
  },
  other: {
    // Local business metadata
    "business:contact_data:street_address": "Lakeside Road, Pokhara",
    "business:contact_data:locality": "Pokhara",
    "business:contact_data:region": "Gandaki Province",
    "business:contact_data:postal_code": "33700",
    "business:contact_data:country_name": "Nepal",
    "business:contact_data:email": "info@perkybeanspokhara.com",
    "business:contact_data:phone_number": "+977-XXXXXXXXX",
    "geo.position": "28.2127396,83.9467529",
    ICBM: "28.2127396, 83.9467529",
    "og:locale:alternate": "ne_NP",
    "og:price:currency": "NPR",
    "og:price:standard_amount": "150-800",
    "place:location:latitude": "28.2127396",
    "place:location:longitude": "83.9467529",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QSK4RYKMW0"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-QSK4RYKMW0');
  `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <NextTopLoader color="#008000	" showSpinner={false} />

        {children}
        <Toaster />
      </body>
    </html>
  );
}
