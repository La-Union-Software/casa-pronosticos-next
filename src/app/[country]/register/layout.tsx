import type React from "react"
import type { Metadata } from "next"
import { getCountryName } from "@/utils/countries"

interface RegisterPageProps {
  params: {
    country: string
  }
}

export async function generateMetadata({ params }: RegisterPageProps): Promise<Metadata> {
  const countryName = getCountryName(params.country);

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Registro en casas de apuestas en Argentina 2025 | Casa de Pronósticos",
      description: "Regístrate en las principales casas de apuestas en Argentina. Bonos de bienvenida y promociones 2025 disponibles.",
    },
    cl: {
        title: "Registro en casas de apuestas en Chile 2025 | Casa de Pronósticos",
        description: "Regístrate en casas de apuestas chilenas y accede a bonos de bienvenida en 2025."
    },
    pe: {
        title: "Registro en casas de apuestas en Perú 2025 | Casa de Pronósticos",
        description: "Regístrate en casas de apuestas peruanas. Bonos por bienvenida y promociones activas en 2025."
    },
    ec: {
        title: "Registro en casas de apuestas en Ecuador 2025 | Casa de Pronósticos",
        description: "Abre tu cuenta en casas de apuestas en Ecuador. Bonos de bienvenida disponibles en 2025."
    },
    co: {
        title: "Registro en casas de apuestas en Colombia 2025 | Casa de Pronósticos",
        description: "Registro en casas de apuestas en Colombia. Accede a bonos y promociones exclusivas 2025."
    }
  };

  const currentSeo = seoData[params.country] || {
    title: `Registro en casas de apuestas en ${countryName} 2025 | Casa de Pronósticos`,
    description: `Regístrate en las principales casas de apuestas en ${countryName}. Bonos de bienvenida y promociones 2025 disponibles.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
    alternates: {
      canonical: `/${params.country}/register`,
    },
    openGraph: {
      title: currentSeo.title,
      description: currentSeo.description,
      url: `/${params.country}/register`,
    },
  };
}

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
