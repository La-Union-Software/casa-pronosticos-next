import Link from "next/link"
import NavbarMain from "../../../components/NavbarMain"
import CountryNavigation from "../../../components/CountryNavigation"
import BonusesList from "../../../components/BonusesList"
import { notFound } from "next/navigation"
import Faqs from "@/components/Faqs"
import RegistrationPromo from "@/components/RegistrationPromo"
import Footer from "@/components/Footer"
import type { Metadata } from "next"
import { getCountryName } from "@/utils/countries"
// Lista de países válidos
const validCountries = ["ar", "cl", "pe", "ec", "co"]

// Mapeo de códigos de país a nombres completos
const countryNames: { [key: string]: string } = {
  ar: "Argentina",
  cl: "Chile",
  pe: "Perú",
  ec: "Ecuador",
  co: "Colombia",
}


interface BonusesPageProps {
  params: {
    country: string
  }
}

// 🎯 SEO OPTIMIZADO PARA BONOS
export async function generateMetadata({ params }: BonusesPageProps): Promise<Metadata> {
  const countryName = getCountryName(params.country);

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Bonos de apuestas en Argentina 2025 | Casa de Pronósticos",
      description: "Bonos de bienvenida y promociones de apuestas en Argentina 2025. Sin depósito, con depósito y cashback. ¡Aprovecha las mejores ofertas!",
    },
    cl: {
      title: "Bonos de apuestas en Chile 2025 | Casa de Pronósticos",
      description: "Bonos y promociones exclusivas para apuestas en Chile 2025. ¡Sin depósito, cashback y más beneficios!",
    },
    pe: {
      title: "Bonos de apuestas en Perú 2025 | Casa de Pronósticos",
      description: "Bonos de apuestas en Perú 2025. Promociones sin depósito, con depósito y reembolsos.",
    },
    ec: {
      title: "Bonos de apuestas en Ecuador 2025 | Casa de Pronósticos",
      description: "Bonos de apuestas en Ecuador 2025. Recibe ofertas por registro, depósito y promociones especiales.",
    },
    co: {
      title: "Bonos de apuestas en Colombia 2025 | Casa de Pronósticos",
      description: "Bonos de apuestas en Colombia 2025. Promociones exclusivas por depósito, cashback y sin depósito.",
    },
  };

  const currentSeo = seoData[params.country] || {
    title: `Bonos de Apuestas en ${countryName} | Ofertas Exclusivas 2025`,
    description: `Los mejores bonos de bienvenida y promociones exclusivas en ${countryName}. Sin depósito, con depósito y cashback. ¡Aprovecha las mejores ofertas!`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
    keywords: [
      `bonos apuestas ${countryName.toLowerCase()}`,
      `bono bienvenida ${countryName.toLowerCase()}`,
      `promociones apuestas ${countryName.toLowerCase()}`,
      `bonos sin depósito ${countryName.toLowerCase()}`,
      `cashback apuestas ${countryName.toLowerCase()}`,
    ],
    alternates: {
      canonical: `/${params.country}/bonuses`,
    },
    openGraph: {
      title: currentSeo.title,
      description: currentSeo.description,
      url: `/${params.country}/bonuses`,
    },
  };
}
export default function BonusesPage({ params }: { params: { country: string } }) {
  // Validar que el país existe
  if (!validCountries.includes(params.country)) {
    notFound()
  }

  const countryName = countryNames[params.country]

  return (
    <main className="min-h-screen bg-black">
      <NavbarMain />
      <CountryNavigation />

      <div className="container mx-auto px-4 py-8 md:px-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">Bonos de Casas de Apuestas en {countryName}</h1>
          <p className="mt-4 text-gray-300">
            Descubre los mejores bonos de bienvenida y promociones de las casas de apuestas en {countryName}. Compara y
            elige la mejor oferta para ti.
          </p>
        </div>


        <div className="mb-8">
          <BonusesList country={params.country} />
        </div>

        <div className="bg-[#111] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">¿Cómo funcionan los bonos de apuestas?</h2>
          <p className="text-gray-300 mb-4">
            Los bonos de bienvenida son ofertas que las casas de apuestas ofrecen a nuevos usuarios al registrarse.
            Estos pueden ser bonos sin depósito, bonos de primer depósito o apuestas gratis.
          </p>
          <p className="text-gray-300 mb-4">
            Es importante leer los términos y condiciones de cada bono, ya que suelen tener requisitos de apuesta
            (rollover) que debes cumplir antes de poder retirar las ganancias.
          </p>
          <Link
            href={`/${params.country}/register`}
            className="inline-block mt-2 bg-[#4ade80] text-black px-6 py-2 rounded-md font-medium hover:bg-[#22c55e]"
          >
            Registrarse ahora
          </Link>
        </div>

        {/* FAQ Section */}
        <Faqs />

        {/* Registration Promo Section */}

        <section className="mb-12">
          <RegistrationPromo />
        </section>


      </div>

      <Footer params={params} countryName={countryName} />
    </main>
  )
}
