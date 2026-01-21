import Link from "next/link"
import DailyPredictions from "@/components/DailyPredictions"
import { Globe } from "lucide-react"
import NavbarMain from "@/components/NavbarMain"
import PopularPredictionslist from "@/components/PopularPredictionsList"

export default function PredictionsPage() {
  return (
    <>
      {/* Navigation Bar */}
      <NavbarMain />

      {/* Country Navigation */}
      <div className="container mx-auto px-4 py-8 md:px-6">
        <h1 className="mb-6 text-3xl font-bold text-white md:text-4xl">Pronósticos</h1>

        <section className="mb-12">
          <DailyPredictions />
        </section>

        <section className="mb-12">
          <PopularPredictionslist />
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-white">Estadísticas de Pronósticos</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-[#111] p-6 text-center">
              <div className="text-3xl font-bold text-[#4ade80]">78%</div>
              <p className="mt-2 text-gray-300">Aciertos en la última semana</p>
            </div>
            <div className="rounded-lg bg-[#111] p-6 text-center">
              <div className="text-3xl font-bold text-[#4ade80]">245+</div>
              <p className="mt-2 text-gray-300">Pronósticos semanales</p>
            </div>
            <div className="rounded-lg bg-[#111] p-6 text-center">
              <div className="text-3xl font-bold text-[#4ade80]">1.95</div>
              <p className="mt-2 text-gray-300">Cuota media</p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
