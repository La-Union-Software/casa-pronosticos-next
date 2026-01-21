import Link from "next/link"
import { UserPlus } from "lucide-react"
import Image from "next/image"
import logoCasas from "../../assets/logos/logotipo_casa.svg"

const RegistrationPromo = () => {
  return (
    <div className="rounded-lg bg-[#111] bg-opacity-70 p-6 md:p-8 relative overflow-hidden border-2 border-[#4ade80]">
      <div className="absolute top-4 right-4 z-20">
        <div className="w-12 h-12 mt-4 animate-pulse" style={{ animationDuration: "3s" }}>
          <img src="/logo.png" alt="Casa de Pronósticos Icon" className="w-full h-full" />
        </div>
      </div>
      <div className="relative z-10">
                    <Image src={logoCasas} alt="Logo" width={200} height={20} />
        <h3 className="text-2xl md:text-3xl font-bold text-[#4ade80] mb-4">Regístrate y accede a lo Mejor</h3>

        <p className="text-lg text-white mb-6">
          Únete a la familia de Casa de Pronósticos y disfruta de grandes ventajas:
        </p>

        <ul className="space-y-3 mb-8">
          <li className="flex items-start text-white">
            <span className="mr-2 text-[#4ade80]">•</span>
            <span>Crea tu perfil</span>
          </li>
          <li className="flex items-start text-white">
            <span className="mr-2 text-[#4ade80]">•</span>
            <span>Disfruta de pronósticos gratuitos</span>
          </li>
          <li className="flex items-start text-white">
            <span className="mr-2 text-[#4ade80]">•</span>
            <span>Consigue las mejores promociones y bonos</span>
          </li>
        </ul>

        <Link
          href={`/ar/register`}
          className="flex items-center justify-center gap-2 w-full bg-[#4ade80] hover:bg-[#22c55e] text-black font-medium text-center py-3 rounded-md transition-colors text-lg"
        >
          <UserPlus className="w-5 h-5" />
          Regístrate ahora
        </Link>
      </div>

      {/* Background gradient effect */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#4ade80]/10 to-transparent"></div>
    </div>
  )
}

export default RegistrationPromo