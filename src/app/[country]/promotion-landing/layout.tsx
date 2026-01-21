import type React from "react"
import type { Metadata } from "next"
import { getCountryName } from "@/utils/countries"

interface PromotionLandingPageProps {
  params: {
    country: string
  }
}

export async function generateMetadata({ params }: PromotionLandingPageProps): Promise<Metadata> {
  const countryName = getCountryName(params.country);

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Casas de apuestas y promociones en Argentina 2025 | Casa de Pronósticos",
      description: "Casas de apuestas destacadas en Argentina con bonos 2025. Comparativas, promociones exclusivas y predicciones deportivas.",
    },
    // Add other countries here if needed
  };

  const currentSeo = seoData[params.country] || {
    title: `Casas de apuestas y promociones en ${countryName} 2025 | Casa de Pronósticos`,
    description: `Casas de apuestas destacadas en ${countryName} con bonos 2025. Comparativas, promociones exclusivas y predicciones deportivas.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
    alternates: {
      canonical: `/${params.country}/promotion-landing`,
    },
    openGraph: {
      title: currentSeo.title,
      description: currentSeo.description,
      url: `/${params.country}/promotion-landing`,
    },
  };
}

export default function PromotionLandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
