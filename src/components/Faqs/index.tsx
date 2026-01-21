"use client"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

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



export default function Faqs({ title = "Preguntas Frecuentes", questions = faqs, colorTitle = "text-white" }: { title?: string, questions?: { question: string; answer: string }[], colorTitle?: string }) {
    const [openFaq, setOpenFaq] = useState<number | null>(null)

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index)
    }



    return (

        <div className="w-full py-24">
            <h2 className={`mb-8 text-center text-3xl font-bold ${colorTitle}`}>{title}</h2>

            <div className="space-y-4">
                {questions.map((faq, index) => (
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
                            className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                }`}
                        >
                            <div className="bg-[#0a0a0a] p-6 text-gray-300">{faq.answer}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>



    )
}
