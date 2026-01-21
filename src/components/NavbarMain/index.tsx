"use client"

import { Globe, Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import logoCasas from "../../assets/logos/logotipo_casa.svg"

export default function NavbarMain() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const params = useParams()
  const currentCountry = (params?.country as string) || "ar"

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 z-50 bg-[#0e0e0e] text-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center space-x-6">
          <Link href={`/${currentCountry}`} className="text-xl font-bold text-[#4ade80]">
            <Image src={logoCasas} alt="Logo" width={200} height={40} />
          </Link>

                    <div className="hidden lg:flex lg:space-x-8 justify-center flex-1">
            <Link href={`/${currentCountry}/bookmakers`} className="hover:text-[#4ade80] whitespace-nowrap">
              Casas
            </Link>
            <Link href={`/${currentCountry}/bonuses`} className="hover:text-[#4ade80] whitespace-nowrap">
              Bonos
            </Link>
            <Link href={`/${currentCountry}/blog`} className="hover:text-[#4ade80] whitespace-nowrap">
              Blog
            </Link>
          </div>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="rounded-full p-2 hover:bg-[#4ade80] transition-colors" aria-label="Seleccionar país">
            <Globe className="h-4 w-4 md:h-5 md:w-5" />
          </button>
          {/* <span className="font-medium text-sm md:text-base">ES</span> */}
          {/* <Link
            href={`/${currentCountry}/login`}
            className="hidden lg:block rounded-md border border-[#4ade80] px-3 py-1.5 text-xs md:text-sm font-medium text-white hover:bg-[#4ade80] hover:text-black transition-colors whitespace-nowrap"
          >
            Iniciar sesión
          </Link> */}
          <Link
            href={`/${currentCountry}/register`}
            className="rounded-md bg-[#4ade80] px-3 py-1.5 text-xs md:text-sm font-medium text-black hover:bg-[#22c55e] transition-colors whitespace-nowrap"
          >
            Registrarse
          </Link>
          <button
            className="lg:hidden p-2 hover:bg-[#4ade80] rounded transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute w-full bg-[#0e0e0e] shadow-lg border-t border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <Link
              href={`/${currentCountry}/bookmakers`}
              className="block py-2 text-white hover:text-[#4ade80] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Casas de Apuestas
            </Link>
            <Link
              href={`/${currentCountry}/bonuses`}
              className="block py-2 text-white hover:text-[#4ade80] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Bonos
            </Link>
            <Link
              href={`/${currentCountry}/blog`}
              className="block py-2 text-white hover:text-[#4ade80] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <div className="pt-3 border-t border-gray-800 space-y-2">
              {/* <Link
                href={`/${currentCountry}/login`}
                className="block w-full text-center rounded-md border border-[#4ade80] px-4 py-2 text-sm font-medium text-white hover:bg-[#4ade80] hover:text-black transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Iniciar sesión
              </Link> */}
              <Link
                href={`/${currentCountry}/register`}
                className="block w-full text-center rounded-md bg-[#4ade80] px-4 py-2 text-sm font-medium text-black hover:bg-[#22c55e] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
