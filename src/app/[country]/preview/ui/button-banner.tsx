import { ArrowRight } from "lucide-react"
import Image from "next/image"

import logoCasas from "@/assets/logos/logotipo_casa.svg"

export default function ButtonBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-black p-4 sm:p-6 md:p-8 border-2 border-green-400 my-4">
      <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2">
        <Image src={logoCasas} alt="Logo" width={200} height={40} />
      </div>

      <div className="flex items-center justify-center min-h-[80px] sm:min-h-[100px] md:min-h-[120px] ml-36 sm:ml-44 md:ml-52">
        <button className="bg-black text-green-400 border-2 border-green-400 px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200 hover:bg-green-400 hover:text-black hover:border-transparent text-sm sm:text-base">
          Participar por el Bono
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
