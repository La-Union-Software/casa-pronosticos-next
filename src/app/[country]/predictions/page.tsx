import Link from "next/link"
import NavbarMain from "../../../components/NavbarMain"
import CountryNavigation from "../../../components/CountryNavigation"
import { notFound } from "next/navigation"
import DailyPredictions from "@/components/DailyPredictions"
import Footer from "@/components/Footer"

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

export async function generateMetadata({ params }: { params: { country: string } }) {
  // Validar que el país existe
  if (!validCountries.includes(params.country)) {
    return {
      title: "Predicciones Deportivas | Casa de Pronósticos",
      description: "Predicciones y pronósticos deportivos actualizados diariamente por nuestros expertos.",
    }
  }

  const countryName = countryNames[params.country];

  const seoData: { [key: string]: { title: string; description: string } } = {
    ar: {
      title: "Predicciones deportivas en Argentina 2025 | Casa de Pronósticos",
      description: "Pronósticos y predicciones deportivas para Argentina 2025. Análisis diario de expertos en fútbol y otros deportes.",
    },
    cl: {
      title: "Predicciones deportivas en Chile 2025 | Casa de Pronósticos",
      description: "Predicciones deportivas en Chile 2025. Pronósticos de fútbol y análisis diarios.",
    },
    pe: {
      title: "Predicciones deportivas en Perú 2025 | Casa de Pronósticos",
      description: "Pronósticos deportivos en Perú 2025. Picks actualizados y análisis expertos todos los días.",
    },
    ec: {
      title: "Predicciones deportivas en Ecuador 2025 | Casa de Pronósticos",
      description: "Predicciones deportivas en Ecuador 2025. Pronósticos diarios realizados por analistas profesionales.",
    },
    co: {
      title: "Predicciones deportivas en Colombia 2025 | Casa de Pronósticos",
      description: "Pronósticos deportivos en Colombia 2025. Picks diarios para fútbol, tenis y más deportes.",
    },
  };

  const currentSeo = seoData[params.country] || {
    title: `Predicciones Deportivas en ${countryName} | Casa de Pronósticos`,
    description: `Predicciones y pronósticos deportivos actualizados diariamente por nuestros expertos para ${countryName}.`,
  };

  return {
    title: currentSeo.title,
    description: currentSeo.description,
  };
}

export default function PredictionsPage({ params }: { params: { country: string } }) {
  // Validar que el país existe
  if (!validCountries.includes(params.country)) {
    notFound()
  }

  const countryName = countryNames[params.country]

  // Datos de ejemplo para predicciones
  const predictions = [
    {
      id: 1,
      league: "Liga Profesional",
      match: "River Plate vs Boca Juniors",
      prediction: "River Plate gana",
      odds: "1.85",
      date: "2023-05-25",
      time: "20:00",
    },
    {
      id: 2,
      league: "Primera División",
      match: "Universidad de Chile vs Colo-Colo",
      prediction: "Empate",
      odds: "3.20",
      date: "2023-05-26",
      time: "18:30",
    },
    {
      id: 3,
      league: "Liga 1",
      match: "Alianza Lima vs Universitario",
      prediction: "Más de 2.5 goles",
      odds: "1.95",
      date: "2023-05-27",
      time: "19:15",
    },
    {
      id: 4,
      league: "Serie A",
      match: "Barcelona SC vs Emelec",
      prediction: "Ambos equipos marcan",
      odds: "1.75",
      date: "2023-05-28",
      time: "16:00",
    },
    {
      id: 5,
      league: "Liga BetPlay",
      match: "Atlético Nacional vs Millonarios",
      prediction: "Atlético Nacional gana",
      odds: "2.10",
      date: "2023-05-29",
      time: "20:30",
    },
  ]

  return (
    <main className="min-h-screen bg-black">
      <NavbarMain />
      <CountryNavigation />

      <div className="container mx-auto px-4 py-8 md:px-16">
        <h1 className="mb-6 text-3xl font-bold text-white md:text-4xl">Pronósticos</h1>

        <section className="mb-12">
          <DailyPredictions />
        </section>
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">Pronósticos Deportivos en {countryName}</h1>
          <p className="mt-4 text-gray-300">
            Nuestros expertos analizan los partidos más importantes para ofrecerte las mejores pronósticos deportivos
            en {countryName}. Actualizado diariamente con los pronósticos más precisos.
          </p>
        </div>

        <div className="mb-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {predictions.map((prediction) => (
              <div key={prediction.id} className="bg-[#111] rounded-lg overflow-hidden">
                <div className="bg-[#222] px-4 py-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{prediction.league}</span>
                    <span className="text-gray-400 text-sm">
                      {prediction.date} • {prediction.time}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-2">{prediction.match}</h3>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[#4ade80] font-medium">{prediction.prediction}</span>
                    <span className="bg-[#4ade80] text-black px-2 py-1 rounded text-sm font-bold">
                      {prediction.odds}
                    </span>
                  </div>
                  <Link
                    href={`/${params.country}/register`}
                    className="block w-full text-center bg-[#333] hover:bg-[#444] text-white py-2 rounded transition-colors"
                  >
                    Ver análisis completo
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">¿Cómo utilizamos nuestras predicciones?</h2>
          <p className="text-gray-300 mb-4">
            Nuestras predicciones están basadas en análisis estadísticos, forma de los equipos, historial de
            enfrentamientos y otros factores relevantes. Sin embargo, recuerda que las apuestas deportivas siempre
            conllevan un riesgo.
          </p>
          <p className="text-gray-300 mb-4">
            Te recomendamos utilizar nuestros pronósticos como una guía, pero siempre realizar tu propio análisis antes
            de apostar.
          </p>
          <Link
            href={`/${params.country}/register`}
            className="inline-block mt-2 bg-[#4ade80] text-black px-6 py-2 rounded-md font-medium hover:bg-[#22c55e]"
          >
            Registrarse ahora
          </Link>
        </div>
      </div>

     <Footer params={params} countryName={countryName}/>
     
    </main>
  )
}
