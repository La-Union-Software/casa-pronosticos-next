import Link from "next/link"
import SportsBonusSection from "../../components/SportsBonusSection"
import CountryNavigation from "../../components/CountryNavigation"
import NavbarMain from "../../components/NavbarMain"
import RegistrationPromo from "../../components/RegistrationPromo"
import { WebsiteJsonLd, OrganizationJsonLd } from "../../components/JsonLd"
import { notFound } from "next/navigation"
import Testimonials from "@/components/Testimonials"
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



interface CountryPageProps {
  params: {
    country: string
  }
}


// 🎯 SEO OPTIMIZADO POR PAÍS
export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const countryName = getCountryName(params.country);
  const countryCode = params.country.toUpperCase();

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Mejores casas de apuestas en Argentina 2025 | Casa de Pronósticos",
      description: "Descubre las mejores casas de apuestas en Argentina 2025. Bonos exclusivos, pronósticos deportivos y guías completas.",
    },
    cl: {
      title: "Mejores casas de apuestas en Chile 2025 | Casa de Pronósticos",
      description: "Casas de apuestas destacadas en Chile 2025. Bonos exclusivos, análisis de sitios y predicciones deportivas.",
    },
    pe: {
      title: "Mejores casas de apuestas en Perú 2025 | Casa de Pronósticos",
      description: "Mejores casas de apuestas en Perú 2025. Comparativas, promociones y pronósticos actualizados a diario.",
    },
    ec: {
      title: "Mejores casas de apuestas en Ecuador 2025 | Casa de Pronósticos",
      description: "Casas de apuestas recomendadas en Ecuador 2025. Guías, bonos exclusivos y predicciones deportivas actualizadas.",
    },
    co: {
      title: "Mejores casas de apuestas en Colombia 2025 | Casa de Pronósticos",
      description: "Las mejores casas de apuestas en Colombia 2025. Bonos por registro, pronósticos diarios y comparativas confiables.",
    },
  };

  const currentSeo = seoData[params.country] || {
    title: `Mejores Casas de Apuestas en ${countryName} 2025 | Bonos y Pronósticos`,
    description: `Descubre las mejores casas de apuestas en ${countryName}. Bonos exclusivos, pronósticos deportivos y guías completas.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
    keywords: [
      `casas de apuestas ${countryName.toLowerCase()}`,
      `bonos apuestas ${countryName.toLowerCase()}`,
      `pronósticos deportivos ${countryName.toLowerCase()}`,
      `bookmakers ${countryName.toLowerCase()}`,
      `apuestas deportivas ${countryCode}`,
      "bet365",
      "betano",
      "codere",
      "betsson",
    ],
    alternates: {
      canonical: `/${params.country}`,
    },
    openGraph: {
      title: currentSeo.title,
      description: currentSeo.description,
      url: `/${params.country}`,
      images: [
        {
          url: `/og-images/${params.country}.jpg`, // Imagen específica por país
          width: 1200,
          height: 630,
          alt: `Casas de Apuestas en ${countryName}`,
        },
      ],
    },
    twitter: {
      title: currentSeo.title,
      description: currentSeo.description,
      images: [`/twitter-images/${params.country}.jpg`],
    },
  };
}

export default function CountryHomePage({ params }: { params: { country: string } }) {
  // Validar que el país existe
  if (!validCountries.includes(params.country)) {
    notFound()
  }

  const countryName = countryNames[params.country]

  return (
    <main className="min-h-screen bg-black">
      {/* JSON-LD structured data */}
      <WebsiteJsonLd />
      <OrganizationJsonLd />

      <NavbarMain />

      {/* Country Navigation */}
      <CountryNavigation />

      {/* Mobile Navigation */}
      <div className="bg-[#0e0e0e]/90 px-4 py-2 lg:hidden">
        <div className="flex items-center justify-between">
          <div className="flex space-x-6 overflow-x-auto whitespace-nowrap pb-1 text-sm text-white">
            <Link href={`/${params.country}/bookmakers`} className="hover:text-[#4ade80]">
              Casas de Apuestas
            </Link>
            <Link href={`/${params.country}/bonuses`} className="hover:text-[#4ade80]">
              Bonos
            </Link>
            <Link href={`/${params.country}/blog`} className="hover:text-[#4ade80]">
              Blog
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 md:px-16">
        {/* Sports and Bonus Section */}
        <section className="mb-12">
          <SportsBonusSection country={params.country} />
        </section>

        {/* Registration Promo Section */}
        <section className="mb-12">
          <RegistrationPromo />
        </section>

        {/* Betting Houses Section
        <section className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Casas de apuestas en {countryName}</h2>
            <Link href={`/${params.country}/bookmakers`} className="text-sm font-medium text-[#4ade80] hover:underline">
              Ver todas
            </Link>
          </div>
          <BettingHouses country={params.country} />
        </section> */}

        {/* Bonuses Section */}
        {/* <section className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Bonos en {countryName}</h2>
            <Link href={`/${params.country}/bonuses`} className="text-sm font-medium text-[#4ade80] hover:underline">
              Ver todos
            </Link>
          </div>
          <BonusesList country={params.country} />
        </section> */}

        {/* Features and Benefits Section */}
        <section>
          <Testimonials />
        </section>
      </div>

      {/* Footer with Lottery Logos */}
      <Footer params={params} countryName={countryName}/>
    </main>
  )
}
