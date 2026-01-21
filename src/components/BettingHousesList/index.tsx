"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Star, Check } from "lucide-react"

const bettingHouses = [
  {
    id: 1,
    name: "Codere",
    logo: "/logos/codere-logo.webp",
    rating: 9.5,
    features: ["Buenas promociones.", "Excelentes apuestas especiales.", "Web intuitiva y fácil de usar."],
    bonusType: "Bono exclusivo",
  },
  {
    id: 2,
    name: "Betano",
    logo: "/logos/betano-logo.jpeg",
    rating: 9.3,
    features: ["Excelente bono de bienvenida.", "Sensacional sección de ofertas.", "Gran página web."],
    bonusType: "Gran bono",
  },
  {
    id: 3,
    name: "Bet365",
    logo: "/logos/bet365-logo.png",
    rating: 9.1,
    features: [
      "Bono exclusivo: Código 'TOPBET'.",
      "Excelente plataforma de apuestas live.",
      "Fantásticas cuotas en mercados principales.",
    ],
    bonusType: "Bono exclusivo",
  },
  {
    id: 4,
    name: "Betsson",
    logo: "/logos/betsson-logo.png",
    rating: 8.9,
    features: [
      "Dilatada experiencia en el sector.",
      "Gran variedad de apuestas.",
      "Excelente promoción de bienvenida.",
    ],
    bonusType: "",
  },
]

export default function BettingHousesList() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="space-y-4">
      {bettingHouses.map((house) => (
        <div key={house.id} className="border-b border-[#333] pb-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Left column: Logo, name and rating */}
            <div className="flex items-start">
              <div className="flex h-16 w-32 items-center justify-center rounded-md bg-transparent p-2">
                <Image
                  src={house.logo || "/placeholder.svg?height=60&width=120"}
                  alt={`${house.name} logo`}
                  width={120}
                  height={60}
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-bold text-white">{house.name}</h3>
                  {house.bonusType && (
                    <span className="flex items-center text-sm text-[#4ade80]">
                      <span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#4ade80]"></span>
                      {house.bonusType}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(house.rating / 2)
                          ? "fill-[#4ade80] text-[#4ade80]"
                          : i < Math.ceil(house.rating / 2)
                            ? "fill-[#4ade80] text-[#4ade80]"
                            : "fill-none text-gray-400"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium text-white">{house.rating}</span>
                </div>
              </div>
            </div>

            {/* Middle column: Features list */}
            <div className="flex justify-center">
              <div className="space-y-1 text-sm text-gray-300">
                {house.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex w-6 justify-center">
                      <Check className="h-4 w-4 text-[#4ade80]" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Button */}
            <div className="flex items-start justify-end">
              <Link
                href={`/betting-house/${house.id}`}
                className="rounded-md bg-[#4ade80] hover:bg-[#22c55e] px-6 py-2 text-center font-medium text-black transition-colors"
              >
                Apostar
              </Link>
            </div>
          </div>

          {/* Mobile view expand/collapse button */}
          <div className="mt-4 md:hidden">
            <button
              onClick={() => toggleExpand(house.id)}
              className="flex items-center space-x-1 text-sm text-[#3b82f6] hover:underline"
            >
              <span>{expandedId === house.id ? "Ver menos" : "Ver más"}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${expandedId === house.id ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
