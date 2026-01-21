"use client"

import type React from "react"

import { Eye, EyeOff } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useParams } from "next/navigation"
import NavbarMain from "../../../components/NavbarMain"

export default function LoginPage() {
  const params = useParams()
  const country = (params?.country as string) || "ar"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Por favor completa todos los campos")
      return
    }

    try {
      setIsLoading(true)
      // Aquí iría la lógica de autenticación
      console.log("Iniciando sesión con:", { email, password, rememberMe })

      // Simulando un delay para mostrar el estado de carga
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Redireccionar después de iniciar sesión exitosamente
      window.location.href = `/${country}`
    } catch (err) {
      setError("Credenciales incorrectas. Por favor intenta nuevamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#121212]">
      <NavbarMain />

      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col md:flex-row">
        {/* Columna izquierda - Imagen */}
        <div className="hidden w-full bg-[#1a1a1a] md:block md:w-1/2">
          <div className="flex h-full items-center justify-center p-8">
            <div className="relative h-full w-full">
              <Image
                src="/images/river-boca.png"
                alt="Deportes"
                fill
                className="rounded-lg object-cover object-center"
                priority
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-black/40 p-8 text-center">
                <h2 className="mb-4 text-3xl font-bold text-white">Casa de Pronósticos</h2>
                <p className="text-lg text-gray-200">
                  Accede a las mejores predicciones deportivas y bonos exclusivos de casas de apuestas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha - Formulario */}
        <div className="flex w-full items-center justify-center bg-[#121212] p-4 md:w-1/2 md:p-8">
          <div className="w-full max-w-md rounded-lg bg-[#1a1a1a] p-8 shadow-xl">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold text-white">Iniciar Sesión</h1>
              <p className="text-gray-400">Bienvenido de nuevo a Casa de Pronósticos</p>
            </div>

            {error && <div className="mb-6 rounded-md bg-red-900/30 p-3 text-sm text-red-200">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-200">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-200">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="h-4 w-4 rounded border-gray-600 bg-[#2a2a2a] text-[#4ade80] focus:ring-[#4ade80]"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-300">
                    Recordarme
                  </label>
                </div>
                 <a href="#" className="text-sm text-[#4ade80] hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-md bg-[#4ade80] px-4 py-3 font-medium text-black transition-colors hover:bg-[#3cbe6c] disabled:opacity-70"
              >
                {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-400">
              ¿No tienes una cuenta?{" "}
              <Link href={`/${country}/register`} className="text-[#4ade80] hover:underline">
                Regístrate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
