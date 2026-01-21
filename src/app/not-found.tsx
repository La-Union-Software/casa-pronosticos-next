"use client"

import Link from "next/link"
import { XCircle } from "lucide-react"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1a1a1a] px-6 py-24">
      <div className="text-center">
        <div className="flex justify-center">
          <XCircle className="h-24 w-24 text-[#4ade80]" />
        </div>
        <p className="mt-4 text-5xl font-bold text-[#4ade80]">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">Página no encontrada</h1>
        <p className="mt-6 text-base leading-7 text-gray-300">Lo sentimos, la página que estás buscando no existe.</p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/"
            className="rounded-md bg-[#4ade80] px-5 py-3 text-sm font-semibold text-black shadow-sm hover:bg-[#3cbe6c] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade80]"
          >
            Volver a Inicio
          </Link>
          <Link
            href="/#betting-houses"
            className="rounded-md border border-[#4ade80] px-5 py-3 text-sm font-semibold text-[#4ade80] hover:bg-[#4ade80]/10 transition-colors duration-300"
          >
            Ver Casas de Apuestas
          </Link>
        </div>
      </div>
    </div>
  )
}
