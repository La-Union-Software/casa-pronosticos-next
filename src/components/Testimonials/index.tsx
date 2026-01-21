/* eslint-disable react/no-unescaped-entities */
"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import imageIcon from "@/assets/logos/icono_marca.svg"

interface Testimonial {
  id: number
  name: string
  location: string
  quote: string
  rating: number
  image: string
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Martín Rodríguez",
      location: "Buenos Aires",
      quote:
        "Gracias a las recomendaciones de Casa Apuestas pude encontrar las mejores promociones. ¡Gané mi primera apuesta siguiendo sus consejos!",
      rating: 5,
      image: imageIcon,
    },
    {
      id: 2,
      name: "Carolina Méndez",
      location: "Córdoba",
      quote:
        "Increíble la cantidad de información que ofrecen. Me ayudaron a elegir la casa de apuestas perfecta para mí y sus pronósticos son muy acertados.",
      rating: 5,
      image: imageIcon,
    },
    {
      id: 3,
      name: "Alejandro Torres",
      location: "Mendoza",
      quote:
        "Llevo 6 meses siguiendo sus recomendaciones y he aumentado mis ganancias considerablemente. El mejor sitio para comparar bonos.",
      rating: 4,
      image: imageIcon,
    },
    {
      id: 4,
      name: "Luciana Gómez",
      location: "Rosario",
      quote:
        "Las guías para principiantes me ayudaron muchísimo cuando empecé en el mundo de las apuestas. Ahora no tomo ninguna decisión sin consultar primero.",
      rating: 5,
      image: imageIcon,
    },
    {
      id: 5,
      name: "Diego Fernández",
      location: "Tucumán",
      quote:
        "Excelente servicio. Sus análisis de casas de apuestas son completos y objetivos. Me ahorraron mucho tiempo y dinero.",
      rating: 4,
      image: imageIcon,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(testimonials[0])

  const handlePrev = () => {
    const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    setActiveTestimonial(testimonials[newIndex])
  }

  const handleNext = () => {
    const newIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    setActiveTestimonial(testimonials[newIndex])
  }

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
    setActiveTestimonial(testimonials[index])
  }

  return (
    <section className="bg-[#111] py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Lo que dicen nuestros usuarios</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Miles de apostadores confían en nuestras recomendaciones para encontrar las mejores casas de apuestas y
            bonos
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Testimonial principal */}
          <div className="bg-[#1a1a1a] rounded-xl p-6 md:p-8 shadow-lg mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={activeTestimonial.image || "/placeholder.svg"}
                  alt={activeTestimonial.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < activeTestimonial.rating ? "text-[#4ade80] fill-[#4ade80]" : "text-gray-500"}`}
                    />
                  ))}
                </div>
                <p className="text-white text-lg md:text-xl italic mb-4">"{activeTestimonial.quote}"</p>
                <div>
                  <h3 className="text-[#4ade80] font-semibold">{activeTestimonial.name}</h3>
                  <p className="text-gray-400 text-sm">{activeTestimonial.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Controles */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white hover:bg-[#4ade80] transition-colors"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className="p-4 rounded-full flex items-center justify-center"
                  aria-label={`Ver testimonio ${index + 1}`}
                >
                  <div
                    className={`h-2.5 rounded-full transition-all ${
                      index === currentIndex ? "w-4 bg-[#4ade80]" : "w-2.5 bg-gray-600"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white hover:bg-[#4ade80] transition-colors"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
