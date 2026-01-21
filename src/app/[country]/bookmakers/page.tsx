import Link from "next/link"
import NavbarMain from "../../../components/NavbarMain"
import CountryNavigation from "../../../components/CountryNavigation"
import BettingHouses from "../../../components/BettingHouses"
import Faqs from "@/components/Faqs"
import { notFound } from "next/navigation"
import { validCountries, countryNames } from "@/utils/countries"
import { ChevronDown } from "lucide-react"
import RegistrationPromo from "@/components/RegistrationPromo"
import Footer from "@/components/Footer"

export async function generateMetadata({ params }: { params: { country: string } }) {
  // Validar que el país existe
  if (!validCountries.includes(params.country)) {
    return {
      title: "Casas de Apuestas | Casa de Pronósticos",
      description: "Encuentra las mejores casas de apuestas deportivas con licencia.",
    }
  }

  const countryName = countryNames[params.country];

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Casas de apuestas legales en Argentina 2025 | Casa de Pronósticos",
      description: "Comparativa de casas de apuestas legales en Argentina 2025. Licencias, métodos de pago y bonos actualizados.",
    },
    cl: {
      title: "Casas de apuestas en Chile 2025 | Casa de Pronósticos",
      description: "Casas de apuestas deportivas con licencia en Chile 2025. Comparativas actualizadas y bonos.",
    },
    pe: {
      title: "Casas de apuestas en Perú 2025 | Casa de Pronósticos",
      description: "Casas de apuestas con licencia en Perú 2025. Comparativas, métodos de pago y valoraciones expertas.",
    },
    ec: {
      title: "Casas de apuestas en Ecuador 2025 | Casa de Pronósticos",
      description: "Casas de apuestas con licencia en Ecuador 2025. Análisis comparativo y guías para jugadores nuevos.",
    },
    co: {
      title: "Casas de apuestas en Colombia 2025 | Casa de Pronósticos",
      description: "Casas de apuestas deportivas en Colombia 2025. Comparativas legales y bonos por país.",
    },
  };

  const currentSeo = seoData[params.country] || {
    title: `Casas de Apuestas en ${countryName} | Casa de Pronósticos`,
    description: `Encuentra las mejores casas de apuestas deportivas con licencia en ${countryName}. Comparativa completa.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
  };
}

export default function BookmakersPage({ params }: { params: { country: string } }) {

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
          <h1 className="text-3xl font-bold text-white md:text-4xl">Casas de Apuestas en {countryName}</h1>
          <p className="mt-4 text-gray-300">
            Descubre las mejores casas de apuestas deportivas disponibles en {countryName}. Comparamos las plataformas
            más populares para que puedas elegir la que mejor se adapte a tus necesidades.
          </p>
        </div>

        <div className="mb-8">
          <BettingHouses country={params.country} />
        </div>

        <div className="rounded-lg bg-[#111] p-6">
          <h2 className="mb-4 text-xl font-bold text-white">¿Cómo elegir una casa de apuestas?</h2>
          <p className="mb-4 text-gray-300">
            Al elegir una casa de apuestas, es importante considerar factores como la licencia, los métodos de pago
            disponibles, las cuotas ofrecidas, el servicio al cliente y las promociones disponibles.
          </p>
          <p className="mb-4 text-gray-300">
            Todas las casas de apuestas que recomendamos cuentan con licencias oficiales y ofrecen un entorno seguro
            para realizar tus apuestas deportivas.
          </p>
          <Link
            href={`/${params.country}/register`}
            className="mt-2 inline-block rounded-md bg-[#4ade80] px-6 py-2 font-medium text-black hover:bg-[#22c55e]"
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




    <Footer params={params} countryName={countryName}/>

    </main>
  )
}
