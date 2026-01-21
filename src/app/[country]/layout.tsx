import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    template: "%s | Casa de Pronósticos",
    default: "Casa de Pronósticos | Casas de Apuestas y Bonos",
  },
  description: "Encuentra las mejores casas de apuestas, bonos exclusivos y pronósticos deportivos.",
}

export default function CountryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
