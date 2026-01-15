import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "TCHADIANET - Votre partenaire technologique de confiance",
  description:
    "Nous accompagnons les entreprises dans leur transformation digitale en proposant des solutions innovantes et sur mesure.",
  generator: "v0.app",
  openGraph: {
    title: "TCHADIANET - Votre partenaire technologique de confiance",
    description:
      "Nous accompagnons les entreprises dans leur transformation digitale en proposant des solutions innovantes et sur mesure.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <Toaster />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
