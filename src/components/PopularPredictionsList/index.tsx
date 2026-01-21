import Link from "next/link";

export default function PopularPredictionslist() {
  return (
    <>
    <h2 className="mb-6 text-2xl font-bold text-white">Pronósticos Populares</h2>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Sample prediction cards */}
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="overflow-hidden rounded-lg border border-[#333] bg-[#111]">
          <div className="relative h-48 w-full">
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
            <div className="absolute bottom-0 left-0 p-4">
              <span className="mb-1 inline-block rounded bg-[#4ade80] px-2 py-1 text-xs font-medium text-black">
                {item % 2 === 0 ? "La Liga" : "Premier League"}
              </span>
              <h3 className="text-lg font-bold text-white">
                {item % 2 === 0 ? "Barcelona vs Real Madrid" : "Manchester City vs Liverpool"}
              </h3>
            </div>
          </div>
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-gray-400">{`${new Date().toLocaleDateString()}, 20:00`}</span>
              <span className="rounded px-2 py-1 text-sm font-medium text-[#4ade80]">Cuota: 1.85</span>
            </div>
            <p className="mb-4 text-gray-300">
              {item % 2 === 0 ? "Ambos equipos marcarán en el partido" : "Más de 2.5 goles en el encuentro"}
            </p>
            <Link
              href={`/prediction/${item}`}
              className="block w-full rounded bg-[#4ade80] hover:bg-[#22c55e] py-2 text-center font-medium text-black"
            >
              Ver Análisis
            </Link>
          </div>
        </div>
      ))}
    </div>
    </>
  )
}

