"use client"

import type React from "react"

import { Eye, EyeOff, X } from "lucide-react"
import { useState } from "react"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onRegisterClick?: () => void
}

export default function LoginModal({ isOpen, onClose, onRegisterClick }: LoginModalProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  if (!isOpen) return null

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

      // Cerrar el modal después de iniciar sesión exitosamente
      onClose()
    } catch (err) {
      setError("Credenciales incorrectas. Por favor intenta nuevamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegisterClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (onRegisterClick) {
      onClose() // Cerrar el modal de login
      onRegisterClick() // Abrir el modal de registro
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div
        className="relative w-full max-w-md rounded-lg bg-[#1a1a1a] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white">
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-6 text-center text-2xl font-bold text-white">Iniciar Sesión</h2>

        {error && <div className="mb-4 rounded-md bg-red-900/30 p-3 text-sm text-red-200">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-200">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white focus:border-[#4ade80] focus:outline-none"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-200">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white focus:border-[#4ade80] focus:outline-none"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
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
            className="w-full rounded-md bg-[#4ade80] px-4 py-2 font-medium text-black transition-colors hover:bg-[#3cbe6c] disabled:opacity-70"
          >
            {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          ¿No tienes una cuenta?{" "}
          <button onClick={handleRegisterClick} className="text-[#4ade80] hover:underline">
            Regístrate
          </button>
        </div>
      </div>
    </div>
  )
}
