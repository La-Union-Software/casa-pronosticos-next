"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const faqs = [
  {
    question: "¿Ofrecen un bono por primer depósito?",
    answer:
      "Sí, ofrecemos un bono de bienvenida para todos los nuevos usuarios que realizan su primer depósito. El monto y las condiciones pueden variar según la promoción vigente y el país desde donde te registres.",
  },
  {
    question: "¿Cómo puedo activar un bono por depósito?",
    answer:
      "Para activar un bono por depósito, primero debes registrarte en nuestra plataforma. Luego, al realizar tu depósito, asegúrate de seleccionar la opción de bono correspondiente o ingresar el código promocional si es necesario. El bono se acreditará automáticamente en tu cuenta según los términos y condiciones de la promoción.",
  },
  {
    question: "¿Qué es el cobro en efectivo y cómo funciona?",
    answer:
      "El cobro en efectivo es una opción que permite retirar tus ganancias en puntos físicos autorizados. Para utilizarlo, debes solicitar el retiro desde tu cuenta, seleccionando la opción de cobro en efectivo. Recibirás un código que podrás presentar en el punto de pago autorizado para recibir tu dinero en efectivo.",
  },
  {
    question: "¿Cuáles son los métodos de pago disponibles?",
    answer:
      "Ofrecemos una amplia variedad de métodos de pago, incluyendo tarjetas de crédito/débito (Visa, Mastercard), billeteras electrónicas, transferencias bancarias, y servicios de pago locales según tu país. Todos los métodos son seguros y cuentan con la mejor tecnología de encriptación.",
  },
  {
    question: "¿Cuánto tiempo tarda en procesarse un retiro?",
    answer:
      "El tiempo de procesamiento de los retiros varía según el método seleccionado. Generalmente, procesamos todas las solicitudes rápidamente, y la mayoría de los retiros se completan en menos de 24 horas. Para métodos como transferencias bancarias, puede tomar entre 1-3 días hábiles dependiendo de tu banco.",
  },
]

export default function FeaturesBenefits() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="py-12">
      <h2 className="mb-10 text-center text-3xl font-bold text-white">¿Por qué jugar con nosotros?</h2>

      <div className="mb-16 grid gap-6 md:grid-cols-3">
        {/* Fast Deposits and Withdrawals */}
        <div className="rounded-lg bg-[#111] p-6">
          <h3 className="mb-4 text-xl font-bold text-white">Depósito y retiro rápidos</h3>
          <p className="mb-6 text-gray-300">
            Recibí tus ganancias en tiempo récord después de disfrutar de nuestra experiencia de juego.
          </p>
          <div className="mb-2">
            <p className="text-sm text-gray-400">Tiempo promedio de depósito:</p>
            <p className="flex items-center text-lg font-medium text-white">
              1 minuto
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-600 text-xs">i</span>
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Tiempo promedio de proceso de retiro</p>
            <p className="flex items-center text-lg font-medium text-white">
              Rápidamente
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-600 text-xs">i</span>
            </p>
          </div>
        </div>

        {/* Multiple Payment Methods */}
        <div className="rounded-lg bg-[#111] p-6">
          <h3 className="mb-4 text-xl font-bold text-white">Múltiples métodos de pago</h3>
          <p className="mb-6 text-gray-300">
            Ofrecemos una variedad de métodos de depósito y retiro para que puedas hacer todo de manera rápida y segura.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/0f86075d899c9069b235c23b792d70ef.jpg-6DQf1aTezR8o792QesrSd5XPYEny9v.jpeg"
                alt="Visa"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-Mastercard-1eQ3CMIPOJyP8PhvmVsxIeTLUa4ZZB.png"
                alt="Mastercard"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MercadoPago_%28Horizontal%29-eUFLs03mzSC9kQut5AF8qHPatsnAW4.svg"
                alt="Mercado Pago"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Brubank_logo-MmZcRPl2cOhmwpQ8vLNYVe233OF8N6.png"
                alt="Brubank"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Uala%CC%81_%282023%29-fWgc2groO8145XekopBt1lWXQkeq1N.png"
                alt="Ualá"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pago-facil-vector-logo-OzGpRTgltMjW7BSXZ4XjK3bF23SbiF.png"
                alt="Pago Fácil"
                width={60}
                height={40}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* 24/7 Customer Support */}
        <div className="rounded-lg bg-[#111] p-6">
          <h3 className="mb-4 text-xl font-bold text-white">Atención al cliente 24/7</h3>
          <p className="mb-6 text-gray-300">
            Siempre estamos acá para ayudar. Consultá nuestro Centro de Ayuda o{" "}
            <Link href="/soporte" className="text-[#3b82f6] hover:underline">
              comunicate con nuestro equipo de soporte
            </Link>
            .
          </p>
          <div>
            <p className="text-sm text-gray-400">Tiempo promedio de respuesta del chat:</p>
            <p className="text-lg font-medium text-white">30 segundos</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="w-full">
        <h2 className="mb-8 text-center text-2xl font-bold text-white">Preguntas Frecuentes</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-lg border border-[#333] overflow-hidden">
              <button
                className="flex w-full items-center justify-between bg-[#111] px-6 py-4 text-left text-white"
                onClick={() => toggleFaq(index)}
              >
                <span className="text-lg font-medium">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-[#22c55e] transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="bg-[#0a0a0a] p-6 text-gray-300">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
