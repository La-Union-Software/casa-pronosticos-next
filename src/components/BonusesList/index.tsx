"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { getWelcomeBonuses, type WelcomeBonus } from "../../services/welcome-bonuses"
import { getStatesWelcomeBonuses, type State } from "../../services/states"
import ProvinceSelector, { type Province } from "../ProvinceSelector"
import { getBgTailwind } from "@/utils/helper"

interface BonusesListProps {
  country: string
  featured?: boolean
}

export default function BonusesList({ country, featured = false }: BonusesListProps) {
  const [bonuses, setBonuses] = useState<WelcomeBonus[]>([])
  const [allProvinces, setAllProvinces] = useState<Province[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingProvinces, setLoadingProvinces] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null)

  // 1. PRIMERA LLAMADA: Obtener provincias para bonos de bienvenida
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingProvinces(true)
        console.log("🔍 BonusesList - Obteniendo provincias para bonos de bienvenida...")

        const response = await getStatesWelcomeBonuses(country)

        // Convertir States a Provinces
        const provinces: Province[] = response.data
          .map((state: State) => ({
            id: state.id,
            name: state.name,
            code: state.code,
          }))
          .sort((a, b) => a.name.localeCompare(b.name))

        setAllProvinces(provinces)
        console.log("✅ BonusesList - Provincias para bonos de bienvenida obtenidas:", provinces)

        // Establecer Buenos Aires como default si existe
        const buenosAires = provinces.find((p) => p.name === "Buenos Aires")
        if (buenosAires) {
          setSelectedProvince(buenosAires.code)
          console.log("🎯 BonusesList - Buenos Aires seleccionado:", buenosAires.code)
        }
      } catch (err) {
        console.error("❌ BonusesList - Error obteniendo provincias para bonos de bienvenida:", err)
        setError("No se pudieron cargar las provincias disponibles.")
      } finally {
        setLoadingProvinces(false)
      }
    }

    fetchStates()
  }, [country])

  // 2. SEGUNDA LLAMADA: Obtener bonos con Buenos Aires por defecto
  useEffect(() => {
    if (loadingProvinces) return // Esperar a que se carguen las provincias

    const fetchBonuses = async () => {
      try {
        setLoading(true)
        console.log("🎁 BonusesList - Obteniendo bonos para provincia:", selectedProvince)

        const response = await getWelcomeBonuses(country, featured, selectedProvince || undefined)
        setBonuses(response.data)
        setError(null)

        console.log("✅ BonusesList - Bonos obtenidos:", response.data.length)
      } catch (err) {
        setError("No se pudieron cargar los bonos de bienvenida. Intenta nuevamente más tarde.")
        console.error("❌ BonusesList - Error fetching bonuses:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchBonuses()
  }, [country, featured, selectedProvince, loadingProvinces])

  const handleProvinceChange = (provinceCode: string | null) => {
    console.log("🔄 BonusesList - Cambiando provincia a:", provinceCode)
    setSelectedProvince(provinceCode)
  }

  if (loading || loadingProvinces) {
    return (
      <div className="space-y-6">
        {/* Province Selector Skeleton */}
        {country === "ar" && (
          <div className="mb-8">
            <div className="h-10 w-full animate-pulse rounded-md bg-[#333]"></div>
          </div>
        )}

        {/* Bonuses Skeleton */}
        <div className="flex h-60 w-full items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#4ade80]" />
          <span className="ml-2 text-white">
            {loadingProvinces ? "Cargando provincias..." : "Cargando bonos de bienvenida..."}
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
            Mostrando {bonuses.length} bono{bonuses.length !== 1 ? "s" : ""} de bienvenida
            {selectedProvince && ` en ${allProvinces.find((p) => p.code === selectedProvince)?.name}`}
          </p>
        </div>
      )}

      {/* Bonuses List */}
      {bonuses.length === 0 ? (
        <div className="rounded-lg border border-[#333] bg-[#111] p-6 text-center text-white">
          <p>
            {selectedProvince
              ? `No hay bonos de bienvenida disponibles en la provincia seleccionada.`
              : "No hay bonos de bienvenida disponibles para este país en este momento."}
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
          {bonuses.map((bonus) => (
            <div
              key={bonus.id}
              className="flex flex-col items-center justify-between border-b border-[#333] pb-4 pt-4 sm:flex-row"
            >
              <div
                className={`mb-4 flex h-16 w-32 items-center justify-center rounded-md ${getBgTailwind(bonus?.betting_house.name)} p-2 sm:mb-0`}
              >
                <Image
                  src={bonus?.betting_house?.image || "/placeholder.svg"}
                  alt={`${bonus.name} logo`}
                  width={120}
                  height={60}
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <div className="mb-4 text-center sm:mb-0 sm:flex-1 sm:px-6 sm:text-left">
                <h3 className="text-lg font-medium text-white">{bonus.name}</h3>
                {/* Mostrar en qué provincia está disponible el bono */}
                {bonus.state && <p className="text-sm text-gray-400 mt-1">Disponible en: {bonus.state.name}</p>}
              </div>
              <Link
                href={bonus.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#4ade80] hover:bg-[#22c55e] px-6 py-2.5 text-center font-medium text-black transition-colors  sm:min-w-[120px]"
              >
                Registrarse
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
