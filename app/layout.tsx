import type React from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Suspense } from "react"
import { Inter } from "next/font/google"

export const metadata: Metadata = {
  title: "vrikshaveda",
  description: "explore AYURVEDA through a living interactive herbal garden",
  generator: "vrikshaveda.app",
}

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${GeistMono.variable} antialiased`}>
      <body className={`font-sans ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6">{children}</main>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
