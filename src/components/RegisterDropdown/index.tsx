"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, X } from "lucide-react"
import PhoneInput from "../PhoneInput"

export default function RegisterDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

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

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center rounded-md  bg-[#4ade80] hover:bg-[#22c55e] px-4 py-1.5 text-sm font-medium text-black"
      >
        <span>Registrarse</span>
        <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-md border border-[#333] bg-[#0e0e0e] p-4 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Crear Cuenta</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
            >
              <X className="h-4 w-4 text-[#22c55e]" />
            </button>
          </div>

          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-300">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                className="w-full rounded-md border border-[#333] bg-[#1a1a1a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#3b82f6] focus:outline-none"
                placeholder="Tu nombre completo"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full rounded-md border border-[#333] bg-[#1a1a1a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#3b82f6] focus:outline-none"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-300">
                Teléfono
              </label>
              <PhoneInput />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-300">
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                className="w-full rounded-md border border-[#333] bg-[#1a1a1a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#3b82f6] focus:outline-none"
                placeholder="********"
                required
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full rounded-md bg-[#4ade80] hover:bg-[#22c55e] py-2 text-center font-medium text-black"
              >
                Crear Cuenta
              </button>
            </div>

            <div className="text-center text-xs text-gray-400">
              Al registrarte, aceptas nuestros{" "}
              <a href="/terms" className="text-[#22c55e] hover:underline">
                Términos y Condiciones
              </a>{" "}
              y{" "}
              <a href="/privacy" className="text-[#22c55e] hover:underline">
                Política de Privacidad
              </a>
              .
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
