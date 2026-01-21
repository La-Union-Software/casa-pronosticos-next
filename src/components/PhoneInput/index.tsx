"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const countries = [
  { code: "ar", name: "Argentina", dial: "+54" },
  { code: "cl", name: "Chile", dial: "+56" },
  { code: "pe", name: "Perú", dial: "+51" },
  { code: "ec", name: "Ecuador", dial: "+593" },
  { code: "co", name: "Colombia", dial: "+57" },
]

export default function PhoneInput() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [isOpen, setIsOpen] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")

  return (
    <div className="flex">
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center rounded-l-md border border-[#333] bg-[#1a1a1a] px-3 py-2 text-white focus:border-[#3b82f6] focus:outline-none"
        >
          <span>{selectedCountry.dial}</span>
          <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="absolute left-0 z-10 mt-1 max-h-60 w-48 overflow-auto rounded-md border border-[#333] bg-[#0e0e0e] py-1 shadow-lg">
            {countries.map((country) => (
              <button
                key={country.code}
                type="button"
                onClick={() => {
                  setSelectedCountry(country)
                  setIsOpen(false)
                }}
                className="flex w-full items-center px-4 py-2 text-left text-white hover:bg-[#1a1a1a]"
              >
                <span className="mr-2">{country.dial}</span>
                <span>{country.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <input
        type="tel"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        className="w-full flex-1 rounded-r-md border border-[#333] bg-[#1a1a1a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#3b82f6] focus:outline-none"
        placeholder="Número de teléfono"
      />
    </div>
  )
}
