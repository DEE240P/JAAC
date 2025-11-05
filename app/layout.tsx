import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "JAACS Barbershop | Sharp Cuts on Lincoln Ave | Milwaukee, WI",
  description:
    "Premium barbershop on Milwaukee's South Side. Expert fades, tapers, line-ups, and designs. Walk-ins welcome. Book online at 1126 W Lincoln Ave.",
  keywords: "barbershop, Milwaukee, South Side, Lincoln Ave, fades, tapers, haircuts, barber",
  openGraph: {
    title: "JAACS Barbershop | Sharp Cuts on Lincoln Ave",
    description: "Premium barbershop on Milwaukee's South Side. Expert fades, tapers, line-ups, and designs.",
    type: "website",
    locale: "en_US",
    siteName: "JAACS Barbershop",
  },
  twitter: {
    card: "summary_large_image",
    title: "JAACS Barbershop | Sharp Cuts on Lincoln Ave",
    description: "Premium barbershop on Milwaukee's South Side.",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "Barbershop"],
              name: "JAACS Barbershop",
              image: "/images/shop-front.jpg",
              "@id": "https://jaacsbarbershop.com",
              url: "https://jaacsbarbershop.com",
              telephone: "+1-414-XXX-XXXX",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1126 W Lincoln Ave",
                addressLocality: "Milwaukee",
                addressRegion: "WI",
                postalCode: "53215",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 42.9922,
                longitude: -87.9256,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "09:00",
                  closes: "19:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "10:00",
                  closes: "15:00",
                },
              ],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased pl-20 lg:pl-24">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
