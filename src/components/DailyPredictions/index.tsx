"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const predictions = [
  {
    id: 1,
    title: "River Plate vs Boca Juniors",
    league: "Liga Profesional Argentina",
    date: "Hoy, 20:00",
    prediction: "River Plate Gana",
    odds: "2.10",
    image: "/images/river-boca.png",
  },
  {
    id: 2,
    title: "Barcelona vs Real Madrid",
    league: "La Liga",
    date: "Mañana, 16:00",
    prediction: "Más de 2.5 Goles",
    odds: "1.85",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 3,
    title: "Manchester City vs Liverpool",
    league: "Premier League",
    date: "Sábado, 13:30",
    prediction: "Ambos Equipos Marcan",
    odds: "1.75",
    image: "/placeholder.svg?height=200&width=400",
  },
]

export default function DailyPredictions() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === predictions.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? predictions.length - 1 : prev - 1))
  }

  return (
    <div className="relative rounded-lg overflow-hidden">
      <div className="relative h-[300px] md:h-[400px] w-full">
        {predictions.map((prediction, index) => (
          <div
            key={prediction.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10"></div>
            <Image
              src={prediction.image || "/placeholder.svg"}
              alt={prediction.title}
              fill
              className="object-cover"
              priority={index === currentSlide}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm font-medium px-2 py-1 bg-[#4ade80] text-black rounded">
                  {prediction.league}
                </span>
                <span className="text-sm">{prediction.date}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">{prediction.title}</h3>
              <div className="flex flex-col md:flex-row md:items-center justify-between md:space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-medium">Predicción:</span>
                  <span className="text-lg text-[#4ade80]">{prediction.prediction}</span>
                </div>
                <div className="flex items-center space-x-2 mt-2 md:mt-0">
                  <span className="text-lg font-medium">Cuota:</span>
                  <span className="text-lg text-[#4ade80]">{prediction.odds}</span>
                </div>
                <Link
                  href={`/prediction/${prediction.id}`}
                  className="inline-block bg-[#4ade80] hover:bg-[#22c55e] text-black font-medium px-6 py-2 rounded-md transition-colors mt-4 md:mt-0"
                >
                  Ver Análisis Completo
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {predictions.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`p-2 rounded-full`}
            aria-label={`Ir a la diapositiva ${index + 1}`}
          >
            <div className={`w-2 h-2 rounded-full ${index === currentSlide ? "bg-[#4ade80]" : "bg-white/50"}`} />
          </button>
        ))}
      </div>
    </div>
  )
}
