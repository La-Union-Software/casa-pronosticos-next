import type { Metadata } from "next"
import NavbarMain from "@/components/NavbarMain"
import CountryNavigation from "@/components/CountryNavigation"
import BlogGrid from "@/components/BlogGrid"
import { getCountryName } from "../../../utils/countries"
import Link from "next/link"
import Footer from "@/components/Footer"

interface BlogPageProps {
  params: {
    country: string
  }
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const countryName = getCountryName(params.country);

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Blog de apuestas en Argentina 2025 | Casa de Pronósticos",
      description: "Noticias, análisis y consejos sobre apuestas deportivas en Argentina 2025. Actualizado por expertos.",
    },
    cl: {
        title: "Blog de apuestas en Chile 2025 | Casa de Pronósticos",
        description: "Blog de apuestas deportivas en Chile 2025. Noticias, estrategias, consejos y análisis semanales."
    },
    pe: {
        title: "Blog de apuestas en Perú 2025 | Casa de Pronósticos",
        description: "Blog de apuestas deportivas en Perú 2025. Noticias, predicciones y consejos de nuestros expertos."
    },
    ec: {
        title: "Blog de apuestas en Ecuador 2025 | Casa de Pronósticos",
        description: "Apuestas deportivas en Ecuador 2025. Blog con estrategias, análisis y noticias del sector."
    },
    co: {
        title: "Blog de apuestas en Colombia 2025 | Casa de Pronósticos",
        description: "Blog de apuestas deportivas en Colombia 2025. Tips, estrategias y noticias sobre las principales ligas."
    }
  };

  const currentSeo = seoData[params.country] || {
    title: `Blog de Apuestas - ${countryName} | Casa de Apuestas`,
    description: `Últimas noticias, análisis y consejos sobre apuestas deportivas en ${countryName}. Mantente informado con nuestro blog especializado.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
    keywords: `blog apuestas, noticias deportivas, análisis apuestas, consejos apuestas, ${countryName}`,
  };
}

export default function BlogPage({ params }: BlogPageProps) {
  const countryName = getCountryName(params.country)

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <NavbarMain />
      
      {/* Country Navigation */}
      <CountryNavigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Blog de <span className="text-[#4ade80]">Apuestas</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Mantente al día con las últimas noticias, análisis y consejos sobre apuestas deportivas en {countryName}
          </p>
        </div>

        {/* Blog Grid */}
        <BlogGrid country={params.country} />

        {/* Newsletter Card - Simplificada */}
        <div className="mt-16 bg-gradient-to-r from-[#4ade80] to-[#22c55e] rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-black mb-4">¿Quieres más contenido exclusivo?</h3>
          <p className="text-black/80 mb-6 max-w-2xl mx-auto">
            Únete a nuestra comunidad y accede a análisis exclusivos, pronósticos premium y las mejores ofertas de casas
            de apuestas.
          </p>
          <Link
            href={`/${params.country}/register`}
            className="inline-block bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Registrarse Gratis
          </Link>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  )
}
