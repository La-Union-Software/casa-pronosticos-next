"use client"

import type React from "react"

import { Eye, EyeOff } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useParams } from "next/navigation"
import NavbarMain from "../../../components/NavbarMain"
import { registerUser } from "../../../services/auth"
import { ARGENTINA_PROVINCES } from "../../../utils/provinces"
import StatusModal from "../../../components/StatusModal"
import imageRegister from "../../../assets/images/register_image.jpg"

export default function RegisterPage() {
  const params = useParams()
  const country = (params?.country as string) || "ar"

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
  const [statusModal, setStatusModal] = useState<{
    isOpen: boolean
    type: "success" | "error"
    title: string
    message: string
  }>({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.acceptTerms) {
      setStatusModal({
        isOpen: true,
        type: "error",
        title: "Error de validación",
        message: "Debes aceptar los términos y condiciones para continuar",
      })
      return
    }

    if (formData.password !== formData.password_confirmation) {
      setStatusModal({
        isOpen: true,
        type: "error",
        title: "Error de validación",
        message: "Las contraseñas no coinciden",
      })
      return
    }

    if (country === "ar" && !formData.state) {
      setStatusModal({
        isOpen: true,
        type: "error",
        title: "Error de validación",
        message: "Debes seleccionar una provincia",
      })
      return
    }

    setIsLoading(true)

    try {
      const { acceptTerms, ...registerData } = formData
      await registerUser(registerData, country)

      setStatusModal({
        isOpen: true,
        type: "success",
        title: "¡Registro exitoso!",
        message: "Tu cuenta ha sido creada correctamente. Serás redirigido a la página principal.",
      })
    } catch (error: any) {
      console.error("Error al registrarse:", error)
      setStatusModal({
        isOpen: true,
        type: "error",
        title: "Error al registrarse",
        message: error.message || "Ocurrió un error al crear tu cuenta. Por favor intenta nuevamente.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  const handleStatusModalClose = () => {
    setStatusModal({ ...statusModal, isOpen: false })
    if (statusModal.type === "success") {
      // Redireccionar después de cerrar el modal de éxito
      setTimeout(() => {
        window.location.href = `/${country}`
      }, 500)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-[#121212]">
        <NavbarMain />

        <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col md:flex-row">
          {/* Columna izquierda - Formulario */}
          <div className="flex w-full items-center justify-center bg-[#121212] p-4 md:w-1/2 md:p-8">
            <div className="w-full max-w-md rounded-lg bg-[#1a1a1a] p-8 shadow-xl">
              <div className="mb-8 text-center">
                <h1 className="mb-2 text-3xl font-bold text-white">Crear Cuenta</h1>
                <p className="text-gray-400">Únete a nuestra comunidad de apostadores</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-200">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-200">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                    placeholder="tu@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-200">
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
                      className="w-full rounded-r-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      placeholder="Tu número de teléfono"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="city" className="mb-2 block text-sm font-medium text-gray-200">
                      Ciudad
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      placeholder="Tu ciudad"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="postal_code" className="mb-2 block text-sm font-medium text-gray-200">
                      Código postal
                    </label>
                    <input
                      type="text"
                      id="postal_code"
                      name="postal_code"
                      value={formData.postal_code}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      placeholder="CP"
                      required
                    />
                  </div>
                </div>

                {country === "ar" && (
                  <div>
                    <label htmlFor="state" className="mb-2 block text-sm font-medium text-gray-200">
                      Provincia
                    </label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      required
                    >
                      <option value="">Selecciona tu provincia</option>
                      {ARGENTINA_PROVINCES.map((province) => (
                        <option key={province.id} value={province.id}>
                          {province.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-200">
                    Contraseña
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      placeholder="Crea una contraseña segura"
                      required
                      minLength={6}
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

                <div>
                  <label htmlFor="password_confirmation" className="mb-2 block text-sm font-medium text-gray-200">
                    Confirmar contraseña
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="password_confirmation"
                      name="password_confirmation"
                      value={formData.password_confirmation}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-700 bg-[#2a2a2a] px-4 py-3 text-white focus:border-[#4ade80] focus:outline-none"
                      placeholder="Confirma tu contraseña"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                  className="w-full rounded-md bg-[#4ade80] px-4 py-3 text-center font-medium text-black hover:bg-[#22c55e] focus:outline-none disabled:opacity-70"
                >
                  {isLoading ? "Procesando..." : "Crear cuenta"}
                </button>
              </form>

              {/* <div className="mt-8 text-center text-sm text-gray-400">
                ¿Ya tienes una cuenta?{" "}
                <Link href={`/${country}/login`} className="text-[#4ade80] hover:underline">
                  Iniciar sesión
                </Link>
              </div> */}
            </div>
          </div>

          {/* Columna derecha - Imagen */}
          <div className="hidden w-full md:block md:w-1/2">
            <div className="flex h-[800px] items-center justify-center p-8">
              <div className="relative h-full w-full">
                <Image
                  src={imageRegister}
                  alt="Deportes"
                  fill
                  className="rounded-lg object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-black/40 p-8 text-center">
                  <h2 className="mb-4 text-3xl font-bold text-[#4ade80]">Casa de Pronósticos</h2>
                  <p className="text-lg text-gray-200">
                    Regístrate para acceder a bonos exclusivos y las mejores predicciones deportivas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StatusModal
        isOpen={statusModal.isOpen}
        onClose={handleStatusModalClose}
        type={statusModal.type}
        title={statusModal.title}
        message={statusModal.message}
      />
    </>
  )
}
