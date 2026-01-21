import Link from "next/link";

export const metadata = {
  title: "Casa de Pronósticos | Apuestas deportivas en Latinoamérica",
  description:
    "Descubre las mejores casas de apuestas en Latinoamérica 2025. Bonos exclusivos, pronósticos deportivos y guías completas.",
};

export default function RootPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="text-3xl font-bold">
          Bienvenido a Casa de Pronósticos
        </h1>
        <p className="text-sm text-gray-300">
          Elegí tu país para ver bonos, casas de apuestas legales y
          pronósticos personalizados.
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-4">
          <Link href="/ar" className="px-4 py-2 rounded bg-[#4ade80] text-black">
            Argentina
          </Link>
          <Link href="/cl" className="px-4 py-2 rounded bg-[#4ade80] text-black">
            Chile
          </Link>
          <Link href="/pe" className="px-4 py-2 rounded bg-[#4ade80] text-black">
            Perú
          </Link>
          {/* etc */}
        </div>
      </div>
    </main>
  );
}
