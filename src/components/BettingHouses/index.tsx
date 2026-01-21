"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Star, Loader2, Check } from "lucide-react"
import { getBettingHouses, type BettingHouse } from "../../services/betting-houses"
import ProvinceSelector, { type Province } from "../ProvinceSelector"
import { getBgTailwind } from "@/utils/helper"

interface BettingHousesProps {
  country: string
}

// function getBgTailwind(nombre: string): string {
//   // console.log("Nombre recibido:", nombre);
//   switch (nombre) {
//     case "Codere":
//       return "bg-[#79C000]";
//     case "Betano":
//       return "bg-[#FF3C00]";
//     case "Betsson":
//       return "bg-[#FF6600]";
//     case "Bplay":
//       return "bg-[#000000] border border-[#333]";
//     case "divergana":
//       return "bg-[#66cdf1]";
//     case "Divergana":
//       return "bg-[#66cdf1]";
//     case "Easybet":
//       return "bg-[#e63189]";

//     default:
//       return "bg-[#000000] border border-[#333]";
//   }
// }



export default function BettingHouses({ country }: BettingHousesProps) {
  const [bettingHouses, setBettingHouses] = useState<BettingHouse[]>([])
  const [allProvinces, setAllProvinces] = useState<Province[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null)
  const [provincesLoaded, setProvincesLoaded] = useState(false)

  // 1. PRIMERA LLAMADA: Obtener todas las provincias disponibles (sin filtro)
  useEffect(() => {
    const fetchAllProvinces = async () => {
      try {
        console.log("🔍 Obteniendo todas las provincias disponibles...")
        const response = await getBettingHouses(country) // Sin filtro

        // Extraer todas las provincias únicas
        const provinces = new Map<number, Province>()
        response.data.forEach((house) => {
          if (house.states && house.states.length > 0) {
            house.states.forEach((state) => {
              if (!provinces.has(state.id)) {
                provinces.set(state.id, {
                  id: state.id,
                  name: state.name,
                  code: state.code,
                })
              }
            })
          }
        })

        const provincesArray = Array.from(provinces.values()).sort((a, b) => a.name.localeCompare(b.name))
        setAllProvinces(provincesArray)
        setProvincesLoaded(true)

        console.log("✅ Provincias obtenidas:", provincesArray)

        // Establecer Buenos Aires como default si existe
        const buenosAires = provincesArray.find((p) => p.name === "Buenos Aires")
        if (buenosAires) {
          setSelectedProvince(buenosAires.code)
          console.log("🎯 Buenos Aires seleccionado por defecto:", buenosAires.code)
        }
      } catch (err) {
        console.error("❌ Error obteniendo provincias:", err)
        setError("No se pudieron cargar las provincias disponibles.")
      }
    }

    fetchAllProvinces()
  }, [country])

  // 2. SEGUNDA LLAMADA: Obtener casas de apuestas filtradas por provincia
  useEffect(() => {
    if (!provincesLoaded) return // Esperar a que se carguen las provincias

    const fetchFilteredBettingHouses = async () => {
      try {
        setLoading(true)
        console.log("🏠 Obteniendo casas de apuestas para provincia:", selectedProvince)

        const response = await getBettingHouses(country, selectedProvince || undefined)
        setBettingHouses(response.data)
        setError(null)

        console.log("✅ Casas de apuestas obtenidas:", response.data.length)
      } catch (err) {
        setError("No se pudieron cargar las casas de apuestas. Intenta nuevamente más tarde.")
        console.error("❌ Error fetching betting houses:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchFilteredBettingHouses()
  }, [country, selectedProvince, provincesLoaded])

  const handleProvinceChange = (provinceCode: string | null) => {
    console.log("🔄 Cambiando provincia a:", provinceCode)
    setSelectedProvince(provinceCode)
  }

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  if (loading || !provincesLoaded) {
    return (
      <div className="space-y-6">
        {/* Province Selector Skeleton */}
        <div className="mb-8">
          <div className="h-10 w-full animate-pulse rounded-md bg-[#333]"></div>
        </div>

        {/* Betting Houses Skeleton */}
        <div className="flex h-60 w-full items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#4ade80]" />
          <span className="ml-2 text-white">
            {!provincesLoaded ? "Cargando provincias..." : "Cargando casas de apuestas..."}
          </span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-800 bg-red-900/20 p-4 text-center text-white">
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-md bg-[#4ade80] px-4 py-2 text-black hover:bg-[#22c55e]"
        >
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Province Selector - Solo mostrar para Argentina y si hay provincias disponibles */}
      {country === "ar" && allProvinces.length > 0 && (
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-semibold text-white">Filtrar por provincia:</h3>
          <ProvinceSelector
            availableProvinces={allProvinces}
            onProvinceChange={handleProvinceChange}
            selectedProvince={selectedProvince}
          />
          <p className="mt-2 text-sm text-gray-400">
            Mostrando {bettingHouses.length} casa{bettingHouses.length !== 1 ? "s" : ""} de apuestas
            {selectedProvince && ` en ${allProvinces.find((p) => p.code === selectedProvince)?.name}`}
          </p>
        </div>
      )}

      {/* Betting Houses List */}
      {bettingHouses.length === 0 ? (
        <div className="rounded-lg border border-[#333] bg-[#111] p-6 text-center text-white">
          <p>
            {selectedProvince
              ? `No hay casas de apuestas disponibles en la provincia seleccionada.`
              : "No hay casas de apuestas disponibles para este país en este momento."}
          </p>
          {selectedProvince && (
            <button
              onClick={() => setSelectedProvince(null)}
              className="mt-4 rounded-md bg-[#4ade80] px-4 py-2 text-black hover:bg-[#22c55e]"
            >
              Ver todas las provincias
            </button>
          )}
        </div>
      ) : (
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
                    {/* Mostrar provincias donde opera */}
                    {house.states && house.states.length > 0 && (
                      <div className="mt-1 text-xs text-gray-400">
                        Opera en: {house.states.map((state) => state.name).join(", ")}
                      </div>
                    )}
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
        </div>
      )}
    </div>
  )
}
