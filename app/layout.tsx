import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Mem Food Truck — Cinematic Street Flavor in Memphis, TN",
  description:
    "Memphis nights. Hot food. Big flavor. Mem Food Truck serves crispy chicken sandwiches, wings, smoked BBQ, burgers, and dumplings on the streets of Memphis. Call 901-123-4567 to order.",
  keywords: [
    "Mem Food Truck",
    "Memphis food truck",
    "chicken sandwich Memphis",
    "street food Memphis",
    "late night food Memphis",
    "Memphis BBQ",
  ],
  openGraph: {
    title: "Mem Food Truck — Cinematic Street Flavor in Memphis",
    description:
      "Memphis nights. Hot food. Big flavor. Call 901-123-4567 to order.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-background text-foreground antialiased font-sans`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
