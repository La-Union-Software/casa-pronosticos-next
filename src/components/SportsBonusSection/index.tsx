"use client"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ChevronDown, Star, Check } from "lucide-react"
import { getBettingHouses, type BettingHouse } from "../../services/betting-houses"
import { getStatesBettingHouses, type State } from "../../services/states"
import ProvinceSelector, { type Province } from "../ProvinceSelector"
import { getBgTailwind } from "@/utils/helper"

interface SportsBonusSectionProps {
  country?: string
}

// function getBgTailwind(nombre: string): string {
//     switch (nombre) {
//     case "Codere":
//       return "bg-[#79C000]"
//     case "Betano":
//       return "bg-[#FF3C00]"
//     case "Betsson":
//       return "bg-[#FF6600]"
//     case "Bplay":
//       return "bg-[#000000] border border-[#333]"
//     case "Easybet":
//       return "bg-[#e63189]"
//     default:
//       return "bg-[#000000] border border-[#333]"
//   }
// }

export default function SportsBonusSection({ country = "ar" }: SportsBonusSectionProps) {
  const [isClient, setIsClient] = useState(false)
  const [bettingHouses, setBettingHouses] = useState<BettingHouse[]>([])
  const [allProvinces, setAllProvinces] = useState<Province[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingProvinces, setLoadingProvinces] = useState(true)
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<number | null>(null)

  // Ensure component only renders on client side
  useEffect(() => {
    setIsClient(true)
  }, [])

  // 1. PRIMERA LLAMADA: Obtener provincias para casas de apuestas
  useEffect(() => {
    if (!isClient) return

    const fetchStates = async () => {
      try {
        setLoadingProvinces(true)
        console.log("🔍 SportsBonusSection - Obteniendo provincias para casas de apuestas...")

        const response = await getStatesBettingHouses(country)

        // Convertir States a Provinces
        const provinces: Province[] = response.data
          .map((state: State) => ({
            id: state.id,
            name: state.name,
            code: state.code,
          }))
          .sort((a, b) => a.name.localeCompare(b.name))

        setAllProvinces(provinces)
        console.log("✅ SportsBonusSection - Provincias para casas de apuestas obtenidas:", provinces)

        // Establecer Buenos Aires como default si existe
        const buenosAires = provinces.find((p) => p.name === "Buenos Aires")
        if (buenosAires) {
          setSelectedProvince(buenosAires.code)
          console.log("🎯 SportsBonusSection - Buenos Aires seleccionado:", buenosAires.code)
        }
      } catch (err) {
        console.error("❌ SportsBonusSection - Error obteniendo provincias para casas de apuestas:", err)
      } finally {
        setLoadingProvinces(false)
      }
    }

    fetchStates()
  }, [country, isClient])

  // 2. SEGUNDA LLAMADA: Obtener casas de apuestas con Buenos Aires por defecto
  useEffect(() => {
    if (!isClient || loadingProvinces) return

    const fetchBettingHouses = async () => {
      try {
        setLoading(true)
        console.log("🏠 SportsBonusSection - Obteniendo casas para:", selectedProvince)

        const response = await getBettingHouses(country, selectedProvince || undefined)
        setBettingHouses(response.data.slice(0, 5)) // Limitar a 5

        console.log("✅ SportsBonusSection - Casas obtenidas:", response.data.length)
      } catch (err) {
        console.error("❌ SportsBonusSection - Error fetching betting houses:", err)
        setBettingHouses([])
      } finally {
        setLoading(false)
      }
    }

    fetchBettingHouses()
  }, [country, isClient, selectedProvince, loadingProvinces])

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  if (!isClient) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex min-h-[600px] flex-col gap-8 lg:flex-row">
          <div className="order-2 flex flex-1 flex-col lg:order-1">
            <h2 className="mb-6 text-2xl font-bold text-white">Apuestas deportivas</h2>
            <div className="flex flex-1 items-center justify-center rounded-lg bg-[#1a1a1a]">
              <div className="text-white">Cargando...</div>
            </div>
          </div>
          <div className="order-1 flex flex-1 flex-col lg:order-2">
            <h2 className="mb-6 text-2xl font-bold text-white">Mejores Casas de Apuestas</h2>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse rounded-lg bg-[#1a1a1a] p-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-24 rounded bg-gray-700"></div>
                    <div className="flex-1">
                      <div className="h-4 w-3/4 rounded bg-gray-700"></div>
                    </div>
                    <div className="h-8 w-20 rounded bg-gray-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Flex container que se adapta al contenido */}
      <div className="flex min-h-[600px] flex-col gap-8 lg:flex-row">
        {/* Left Column - Sports Matches iframe */}
        <div className="order-2 flex flex-1 flex-col lg:order-1">
          <h2 className="mb-6 text-2xl font-bold text-white">Apuestas deportivas</h2>

          {/* Flex container para el iframe */}
          <div className="flex flex-1 overflow-hidden rounded-lg bg-[#1a1a1a]">
            <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
              <iframe
                src="https://bplay.datafactory.la/pronos/media/html/branded/index_bd.html"
                className="absolute top-0 left-0 w-full h-full border-0"
                scrolling="yes"
                title="Apuestas deportivas en vivo"
                loading="lazy"
                allow="fullscreen"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Betting Houses */}
        <div className="order-1 flex flex-1 flex-col lg:order-2">
          <h2 className="mb-6 text-2xl font-bold text-white">Mejores Casas de Apuestas</h2>

          {/* Province Selector - Solo para Argentina y si hay provincias disponibles */}
          {country === "ar" && allProvinces.length > 0 && (
            <div className="mb-6">
              <ProvinceSelector
                availableProvinces={allProvinces}
                onProvinceChange={setSelectedProvince}
                selectedProvince={selectedProvince}
              />
            </div>
          )}

          {loading || loadingProvinces ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse border-b border-[#333] pb-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-32 rounded bg-gray-700"></div>
                    <div className="flex-1">
                      <div className="h-4 w-3/4 rounded bg-gray-700 mb-2"></div>
                      <div className="h-3 w-1/2 rounded bg-gray-700"></div>
                    </div>
                    <div className="h-8 w-20 rounded bg-gray-700"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : bettingHouses.length > 0 ? (
            <div className="space-y-4">
              {bettingHouses.map((house) => (
                <div key={house.id} className="border-b border-[#333] pb-4">
                  <div className="flex flex-col items-start justify-between sm:flex-row sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`flex h-16 w-32 items-center justify-center rounded-md ${getBgTailwind(house.name)} p-2`}
                      >
                        <Image
                          src={house.image || "/placeholder.svg?height=60&width=120"}
                          alt={`${house.name} logo`}
                          width={64}
                          height={42}
                          className="h-auto max-h-full w-auto max-w-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-bold text-white">{house.name}</h3>
                          {house.flag && (
                            <span className="flex items-center text-sm text-[#4ade80]">
                              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#4ade80]"></span>
                              {house.flag}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor((house.rating || 8) / 2)
                                  ? "fill-[#4ade80] text-[#4ade80]"
                                  : i < Math.ceil((house.rating || 8) / 2)
                                    ? "fill-[#4ade80] text-[#4ade80]"
                                    : "fill-none text-gray-400"
                                }`}
                            />
                          ))}
                          <span className="ml-2 text-sm font-medium text-white"></span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex w-full items-center justify-between sm:mt-0 sm:w-auto sm:space-x-4">
                      <button
                        onClick={() => toggleExpand(house.id)}
                        className="flex items-center space-x-1 text-sm text-[#4ade80] hover:underline sm:hidden"
                      >
                        <span>{expandedId === house.id ? "Ver menos" : "Ver más"}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${expandedId === house.id ? "rotate-180" : ""}`}
                        />
                      </button>

                      <div className="relative">
                        <Link
                          href={house.url || `/${country}/register`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-[#4ade80] px-6 py-2 text-center font-medium text-black transition-colors hover:bg-[#22c55e]"
                        >
                          Registrarse
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-4 space-y-1 text-sm text-gray-300 ${expandedId === house.id || (typeof window !== "undefined" && window.innerWidth >= 640)
                        ? "block"
                        : "hidden sm:block"
                      }`}
                  >
                    {house?.description_items &&
                      house?.description_items.map(
                        (feature, index) =>
                          feature && (
                            <div key={index} className="flex items-start">
                              <div className="flex w-6 justify-center">
                                <Check className="h-4 w-4 text-[#4ade80]" />
                              </div>
                              <span>{feature?.description_item}</span>
                            </div>
                          ),
                      )}
                  </div>
                </div>
              ))}
              <div className="mt-4 text-center">
                <Link href={`/${country}/bookmakers`} className="text-[#4ade80] hover:underline">
                  Ver todas las casas de apuestas
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-lg bg-[#1a1a1a] p-6 text-center">
              <p className="text-gray-400">
                {selectedProvince
                  ? `No hay casas de apuestas disponibles en la provincia seleccionada.`
                  : "No hay casas de apuestas disponibles"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
