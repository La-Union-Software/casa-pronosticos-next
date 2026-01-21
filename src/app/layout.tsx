import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Providers } from "../redux/providers"
import "./globals.css"

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: {
    default: "Casas de apuestas y bonos en Latinoamérica 2025 | Casa de Pronósticos",
    template: "%s | Casa de Pronósticos",
  },
  description:
    "Casas de apuestas y bonos en Argentina, Chile, Perú, Ecuador y Colombia para 2025. Encuentra la mejor opción.",
  keywords: [
    "casas de apuestas",
    "bonos de apuestas",
    "pronósticos deportivos",
    "apuestas deportivas",
    "bookmakers",
    "bet365",
    "betano",
    "codere",
    "betsson",
  ],
  authors: [{ name: "Casa de Pronósticos" }],
  creator: "Casa de Pronósticos",
  publisher: "Casa de Pronósticos",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  metadataBase: new URL("https://casadepronosticos.com"), // Replace with your actual domain
  alternates: {
    canonical: "/",
    languages: {
      "es-AR": "/ar",
      "es-CL": "/cl",
      "es-PE": "/pe",
      "es-EC": "/ec",
      "es-CO": "/co",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://casadepronosticos.com", // Replace with your actual domain
    title: "Casa de Pronósticos | Casas de Apuestas y Bonos",
    description: "Encuentra las mejores casas de apuestas, bonos exclusivos y pronósticos deportivos en Latinoamérica.",
    siteName: "Casa de Pronósticos",
    images: [
      {
        url: "/og-image.jpg", // Create this image in your public folder
        width: 1200,
        height: 630,
        alt: "Casa de Pronósticos - Casas de Apuestas y Bonos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa de Pronósticos | Casas de Apuestas y Bonos",
    description: "Encuentra las mejores casas de apuestas, bonos exclusivos y pronósticos deportivos en Latinoamérica.",
    images: ["/twitter-image.jpg"], // Create this image in your public folder
    creator: "@casadepronosticos", // Replace with your Twitter handle
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code", // Replace with your verification code
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <Providers>
        <body className={poppins.className}>{children}</body>
      </Providers>
    </html>
  )
}
