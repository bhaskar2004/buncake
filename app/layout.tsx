import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lora, Poppins, Raleway } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTopWrapper from "@/components/scroll-to-top-wrapper"

const _playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" })
const _lora = Lora({ subsets: ["latin"], variable: "--font-body" })
const _poppins = Poppins({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-heading" })
const _raleway = Raleway({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "BUNCAKE - Fresh Bakes & Event Hall",
  description:
    "Fresh • Delicious • Made with Love. Explore our bakery items and book our event hall for your special occasions.",
  keywords: "bakery, cakes, pastries, cookies, event hall, birthday party",
  openGraph: {
    title: "BUNCAKE - Fresh Bakes & Event Hall",
    description: "Fresh • Delicious • Made with Love",
    type: "website",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#4F4D9D",
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${_poppins.variable} ${_raleway.variable} font-body antialiased`} suppressHydrationWarning>
        <Navigation />
        <ScrollToTopWrapper>{children}</ScrollToTopWrapper>
        <Footer />
      </body>
    </html>
  )
}
