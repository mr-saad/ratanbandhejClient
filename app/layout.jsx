import "./globals.css"
import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer"
import Provider from "@/lib/context/Provider"
import { DM_Sans } from "next/font/google"
import localFont from "next/font/local";

const SITE_BASE_URL = process.env.NEXT_PUBLIC_SITE_BASE_URL

const dmSans = DM_Sans({
  subsets: ["latin"],
  preload: true,
  display: "swap"
})

const quagera = localFont({
  src: "@/lib/utils/quagera.otf",
  subsets: ["latin"],
  preload: true,
  display: "swap"
})

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#9f0712" },
    { media: "(prefers-color-scheme: dark)", color: "#9f0712" },
  ],
}

export const metadata = {
  title: {
    template: "%s - Ratan Bandhej",
    default: "Ratan Bandhej - One Place For All Your Bandhani Needs",
  },
  alternates: {
    canonical: "https://ratanbandhej.vercel.app",
  },
  metadataBase: new URL("https://ratanbandhej.vercel.app"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "Bandhani Shop",
  manifest: "/site.webmanifest",
  generator: "NextJS",
  keywords: [
    "ratanbandhej",
    "ratan",
    "bandhej",
    "saadkhatri",
    "khatri",
    "saad",
    "house",
    "creative",
    "bandhani",
    "dupatta",
    "banarasi",
    "saree",
    "ratanbandhej.site",
    "ratanbandhej.vercel.app",
    "top-materials",
    "top",
    "material",
    "bandhej",
    "ratan bandhej bhuj",
    "one-place-for-all-your-bandhani-needs",
    "handicraft bandhani",
    "handmade bandhani",
  ],
  applicationName: "Ratan Bandhej",
  referrer: "origin-when-cross-origin",
  creator: "Saad Khatri",
  publisher: "Saad Khatri",
  authors: [{ name: "Saad Khatri", url: "https://instagram.com/sxvd.js" }],
  description:
    "One Place for All Your Bandhani Needs. Ratan Bandhej Provides Their Customers A Large Number Of Variaties In Bandhani Dupattas, Sarees, Top Materials",
  openGraph: {
    title: "Ratan Bandhej - One Place For All Your Bandhani Needs",
    description:
      "One Place for All Your Bandhani Needs. Ratan Bandhej Provides Their Customers A Large Number Of Variaties In Bandhani Dupattas, Sarees, Top Materials",
    url: "https://ratanbandhej.vercel.app",
    siteName: "Ratan Bandhej",
    locale: "en_US",
    type: "website",
    authors: ["Saad Khatri"],
  },
  icons: {
    icon: "/android-chrome-192x192.png",
    apple: "/apple-touch-icon.png",
    other: {
      rel: "android-chrome-512x512",
      url: "/android-chrome-512x512.png",
    },
  },
}

export default function RootLayout({ children }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ratan Bandhej",
    url: SITE_BASE_URL,
    logo: `${SITE_BASE_URL}/android-chrome-512x512.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhuj",
      addressRegion: "Gujarat",
      addressCountry: "IN",
      postalCode: "370001",
      streetAddress: "Apna Nagar - 1",
    },
    sameAs: [
      "https://www.facebook.com/people/Ratan-Bandhej/100071573145928",
      "https://www.instagram.com/ratanbandhejbhuj/",
    ],
  }
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: SITE_BASE_URL,
  }
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning style={{ '--font-serif': quagera.style.fontFamily }}>
      <head>
        <script id="organization" type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script id="web" type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSchema),
          }}
        />
      </head>
      <body className={dmSans.className}>
        <Provider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
        </Provider>
        <Footer />
      </body>
    </html>
  )
}
