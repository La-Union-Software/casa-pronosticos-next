"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, Search } from "lucide-react"

const provinces = [
  "Buenos Aires",
  "Ciudad Autónoma de Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
]

export default function ProvinceSelectorSearch() {
  const [selectedProvince, setSelectedProvince] = useState("Buenos Aires")
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredProvinces, setFilteredProvinces] = useState(provinces)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Filter provinces based on search term
  useEffect(() => {
    const filtered = provinces.filter((province) => province.toLowerCase().includes(searchTerm.toLowerCase()))
    setFilteredProvinces(filtered)
  }, [searchTerm])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [isOpen])

  return (
    <div className="flex gap-2">
      {/* Search Input */}
      <div className="relative flex-1">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Buscar provincia..."
          className="w-full rounded-md border border-[#4ade80] bg-[#0e0e0e] py-2 pl-10 pr-4 text-white placeholder-gray-400 hover:border-[#4ade80] focus:border-[#4ade80] focus:outline-none focus:ring-2 focus:ring-[#4ade80]"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            if (!isOpen) setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      {/* Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between rounded-md border border-[#4ade80] bg-[#0e0e0e] px-4 py-2 text-left text-white hover:border-[#4ade80] focus:outline-none focus:ring-2 focus:ring-[#4ade80]"
        >
          <span>{selectedProvince}</span>
          <ChevronDown className={`ml-2 h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="absolute right-0 z-10 mt-1 max-h-60 w-64 overflow-auto rounded-md border border-[#4ade80] bg-[#0e0e0e] py-1 shadow-lg">
            {/* Search input inside dropdown */}
            <div className="sticky top-0 z-10 bg-[#0e0e0e] p-2">
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Buscar..."
                  className="w-full rounded-md border border-[#4ade80] bg-[#1a1a1a] py-1.5 pl-9 pr-3 text-sm text-white placeholder-gray-400 hover:border-[#4ade80] focus:outline-none focus:ring-1 focus:ring-[#4ade80]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>

            {/* Province list */}
            {filteredProvinces.length > 0 ? (
              filteredProvinces.map((province) => (
                <button
                  key={province}
                  onClick={() => {
                    setSelectedProvince(province)
                    setSearchTerm("")
                    setIsOpen(false)
                  }}
                  className={`block w-full px-4 py-2 text-left hover:bg-[#1a1a1a] ${
                    selectedProvince === province ? "bg-[#1a1a1a] text-[#4ade80]" : "text-white"
                  }`}
                >
                  {province}
                </button>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-400">No se encontraron resultados</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
