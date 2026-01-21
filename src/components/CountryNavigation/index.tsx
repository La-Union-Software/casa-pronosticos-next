"use client"

import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const countries = [
  {
    name: "Argentina",
    code: "ar",
    flag: "/flags/argentina.png",
  },
  {
    name: "Chile",
    code: "cl",
    flag: "/flags/chile.png",
  },
  {
    name: "Perú",
    code: "pe",
    flag: "/flags/peru.png",
  },
  {
    name: "Ecuador",
    code: "ec",
    flag: "/flags/ecuador.png",
  },
  {
    name: "Colombia",
    code: "co",
    flag: "/flags/colombia.png",
  },
]

const CountryNavigation = () => {
  const params = useParams()
  const currentCountry = (params?.country as string) || "ar"
  const [isOpen, setIsOpen] = useState(false)

  const currentCountryData = countries.find((country) => country.code === currentCountry) || countries[0]

  return (
    <div className="bg-black py-4">
      <div className="container mx-auto px-4 md:px-6">
        {/* Desktop Version - Horizontal List */}
        <div className="hidden md:flex justify-center md:justify-start space-x-8 overflow-x-auto">
          {countries.map((country) => (
            <Link
              key={country.code}
              href={`/${country.code}`}
              className={`flex items-center group whitespace-nowrap ${
                currentCountry === country.code ? "text-[#4ade80]" : "text-white"
              }`}
            >
              <div className="relative w-[24px] h-[24px] mr-2 rounded-full border border-white overflow-hidden flex-shrink-0">
                <Image
                  src={country.flag || "/placeholder.svg"}
                  alt={`Bandera de ${country.name}`}
                  width={24}
                  height={24}
                  className="object-cover"
                />
              </div>
              <span className="text-base font-medium transition-transform duration-200 group-hover:scale-110 group-hover:text-[#4ade80]">
                {country.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile Version - Dropdown */}
        <div className="md:hidden relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-full max-w-[200px] mx-auto bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center">
              <div className="relative w-[20px] h-[20px] mr-3 rounded-full border border-white overflow-hidden flex-shrink-0">
                <Image
                  src={currentCountryData.flag || "/placeholder.svg"}
                  alt={`Bandera de ${currentCountryData.name}`}
                  width={20}
                  height={20}
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-medium text-[#4ade80]">{currentCountryData.name}</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-full max-w-[200px] bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
              {countries.map((country) => (
                <Link
                  key={country.code}
                  href={`/${country.code}`}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-3 hover:bg-gray-800 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                    currentCountry === country.code ? "bg-gray-800 text-[#4ade80]" : "text-white"
                  }`}
                >
                  <div className="relative w-[20px] h-[20px] mr-3 rounded-full border border-white overflow-hidden flex-shrink-0">
                    <Image
                      src={country.flag || "/placeholder.svg"}
                      alt={`Bandera de ${country.name}`}
                      width={20}
                      height={20}
                      className="object-cover"
                    />
                  </div>
                  <span className="text-sm font-medium">{country.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && <div className="fixed inset-0 z-40 md:hidden" onClick={() => setIsOpen(false)} />}
    </div>
  )
}

export default CountryNavigation
