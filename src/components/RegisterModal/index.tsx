"use client"

import type React from "react"

import { Eye, EyeOff, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import { registerUser } from "@/services/auth"

interface RegisterModalProps {
  isOpen: boolean
  onClose: () => void
  onLoginClick: () => void
  country?: string
}

export default function RegisterModal({ isOpen, onClose, onLoginClick, country = "ar" }: RegisterModalProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    postal_code: "",
    state: "",
    state_id: "",
    password: "",
    password_confirmation: "",
    acceptTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.acceptTerms) {
      setError("Debes aceptar los términos y condiciones para continuar")
      return
    }

    if (formData.password !== formData.password_confirmation) {
      setError("Las contraseñas no coinciden")
      return
    }

    setError("")
    setSuccess("")
    setIsLoading(true)

    try {
      const { acceptTerms, ...registerData } = formData
      await registerUser(registerData, country)

      setSuccess("¡Registro exitoso! Bienvenido a nuestra plataforma.")

      // Cerrar modal después de 2 segundos
      setTimeout(() => {
        onClose()
        setSuccess("")
        setFormData({
          name: "",
          email: "",
          phone: "",
          city: "",
          postal_code: "",
          state: "",
          state_id: "",
          password: "",
          password_confirmation: "",
          acceptTerms: false,
        })
      }, 2000)
    } catch (error: any) {
      console.error("Error al registrarse:", error)
      setError(error.message || "Ocurrió un error al registrarse. Por favor intenta nuevamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div
        className="relative max-h-[90vh] w-full max-w-md overflow-auto rounded-lg bg-[#1a1a1a] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white" aria-label="Cerrar">
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <h2 className="mb-2 text-2xl font-bold text-white">Crear cuenta</h2>
          <p className="text-sm text-gray-400">Únete a nuestra comunidad de apostadores</p>
        </div>

        {error && <div className="mb-4 rounded-md bg-red-900/30 p-3 text-sm text-red-200">{error}</div>}

        {success && <div className="mb-4 rounded-md bg-green-900/30 p-3 text-sm text-green-200">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-300">
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
              placeholder="Tu nombre completo"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-300">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-300">
              Teléfono
            </label>
            <div className="flex">
              <div className="relative flex w-20 items-center rounded-l-md border border-r-0 border-gray-700 bg-[#2a2a2a] px-2">
                <Image
                  src="/flags/argentina.png"
                  alt="Argentina"
                  width={24}
                  height={24}
                  className="mr-1 h-5 w-5 rounded-full object-cover"
                />
                <span className="text-sm text-white">+54</span>
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-r-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="Tu número de teléfono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="city" className="mb-1 block text-sm font-medium text-gray-300">
                Ciudad
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="Tu ciudad"
                required
              />
            </div>

            <div>
              <label htmlFor="postal_code" className="mb-1 block text-sm font-medium text-gray-300">
                Código postal
              </label>
              <input
                type="text"
                id="postal_code"
                name="postal_code"
                value={formData.postal_code}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="CP"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="state" className="mb-1 block text-sm font-medium text-gray-300">
                Provincia/Estado
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="Provincia"
                required
              />
            </div>

            <div>
              <label htmlFor="state_id" className="mb-1 block text-sm font-medium text-gray-300">
                ID Estado
              </label>
              <input
                type="text"
                id="state_id"
                name="state_id"
                value={formData.state_id}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="ID"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-300">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="Crea una contraseña segura"
                required
                minLength={6}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="password_confirmation" className="mb-1 block text-sm font-medium text-gray-300">
              Confirmar contraseña
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="password_confirmation"
                name="password_confirmation"
                value={formData.password_confirmation}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-2 text-white placeholder-gray-500 focus:border-[#4ade80] focus:outline-none"
                placeholder="Confirma tu contraseña"
                required
                minLength={6}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-start">
            <input
              type="checkbox"
              id="acceptTerms"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              className="mt-1 h-4 w-4 rounded border-gray-700 bg-[#2a2a2a] text-[#4ade80] focus:ring-[#4ade80]"
              required
            />
            <label htmlFor="acceptTerms" className="ml-2 text-xs text-gray-400">
              Acepto los{" "}
              <a href="#" className="text-[#4ade80] hover:underline">
                Términos y Condiciones
              </a>{" "}
              y la{" "}
              <a href="#" className="text-[#4ade80] hover:underline">
                Política de Privacidad
              </a>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-md bg-[#4ade80] px-4 py-2 text-center font-medium text-black hover:bg-[#22c55e] focus:outline-none disabled:opacity-70"
          >
            {isLoading ? "Procesando..." : "Crear cuenta"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          ¿Ya tienes una cuenta?{" "}
          <button onClick={onLoginClick} className="text-[#4ade80] hover:underline">
            Iniciar sesión
          </button>
        </div>
      </div>
    </div>
  )
}
