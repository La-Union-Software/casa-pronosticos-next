"use client"
import { ChevronDown } from "lucide-react"

export interface Province {
  id: number
  name: string
  code: string
}

interface ProvinceSelectorProps {
  availableProvinces: Province[]
  onProvinceChange: (provinceCode: string | null) => void
  selectedProvince: string | null
}

export default function ProvinceSelector({
  availableProvinces,
  onProvinceChange,
  selectedProvince,
}: ProvinceSelectorProps) {
  console.log("🏷️ ProvinceSelector - Provincias disponibles:", availableProvinces)
  console.log("🎯 ProvinceSelector - Provincia seleccionada:", selectedProvince)

  return (
    <div className="relative">
      <label htmlFor="province-selector" className="sr-only">Seleccioná tu provincia</label>
      <select
        id="province-selector"
        value={selectedProvince || ""}
        onChange={(e) => onProvinceChange(e.target.value || null)}
        className="w-full appearance-none rounded-md border border-[#333] bg-[#1a1a1a] px-4 py-2 pr-10 text-white focus:border-[#4ade80] focus:outline-none focus:ring-1 focus:ring-[#4ade80]"
      >
        <option value="">Todas las provincias</option>
        {availableProvinces.map((province) => (
          <option key={province.id} value={province.code}>
            {province.name}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400 pointer-events-none" />
    </div>
  )
}
