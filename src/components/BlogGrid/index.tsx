"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { getBlogPosts, type BlogResponse, type BlogPost } from "../../services/blog"

interface BlogGridProps {
  country: string
}

export default function BlogGrid({ country }: BlogGridProps) {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [blogData, setBlogData] = useState<BlogResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        console.log(`Loading blog posts for country: ${country}, page: ${currentPage}`)
        const response = await getBlogPosts(country, currentPage)
        console.log("Blog response received:", response)
        setBlogData(response)
        setPosts(response.data || [])
      } catch (error) {
        console.error("Error loading blog posts:", error)
        setPosts([])
        setBlogData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [country, currentPage])


  const formatDate = (isoDate: string) => {
    const [y, m, d] = isoDate.split("-");
    return `${d.padStart(2, "0")}/${m.padStart(2, "0")}/${y}`;
  };

  // Función para extraer texto plano del HTML y truncar
  const extractTextFromHTML = (html: string, maxLength = 120) => {
    // Crear un elemento temporal para extraer el texto
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = html
    const textContent = tempDiv.textContent || tempDiv.innerText || ""

    if (textContent.length <= maxLength) return textContent
    return textContent.substring(0, maxLength).trim() + "..."
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Función para organizar los posts en grupos
  const organizePostsInRows = (posts: BlogPost[]) => {
    const rows = []
    let currentIndex = 0

    while (currentIndex < posts.length) {
      const remainingPosts = posts.length - currentIndex

      if (remainingPosts >= 3) {
        // Si hay 3 o más posts, tomar 3 para una fila completa
        rows.push({
          type: "three-columns",
          posts: posts.slice(currentIndex, currentIndex + 3),
        })
        currentIndex += 3
      } else if (remainingPosts === 2) {
        // Si quedan exactamente 2 posts, ocupan 50% cada uno
        rows.push({
          type: "two-columns",
          posts: posts.slice(currentIndex, currentIndex + 2),
        })
        currentIndex += 2
      } else if (remainingPosts === 1) {
        // Si queda 1 post, ocupa toda la fila
        rows.push({
          type: "one-column",
          posts: posts.slice(currentIndex, currentIndex + 1),
        })
        currentIndex += 1
      }
    }

    return rows
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-[#111] rounded-lg overflow-hidden animate-pulse h-[420px] sm:h-[450px]">
              <div className="h-48 bg-gray-700"></div>
              <div className="p-4 sm:p-6">
                <div className="h-4 bg-gray-700 rounded mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-3 bg-gray-700 rounded mb-2"></div>
                <div className="h-3 bg-gray-700 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-[#111] rounded-lg p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-white mb-2">No hay artículos disponibles</h3>
          <p className="text-gray-400 mb-4">
            {blogData?.meta.total === 0
              ? "Aún no se han publicado artículos en el blog."
              : "Vuelve pronto para ver las últimas novedades."}
          </p>
          <div className="text-sm text-gray-500">
            <p>Total de artículos: {blogData?.meta.total || 0}</p>
            <p>
              Página actual: {blogData?.meta.current_page || 1} de {blogData?.meta.last_page || 1}
            </p>
          </div>
        </div>
      </div>
    )
  }

  const rows = organizePostsInRows(posts)

  const renderCard = (post: BlogPost) => (
    <Link
      href={`/${country}/blog/${post.slug || post.id}`}>
      <article
        key={post.id}
        className="bg-[#111] rounded-lg overflow-hidden hover:bg-[#1a1a1a] transition-colors group h-[420px] sm:h-[450px] flex flex-col"
      >
        <div className="relative flex-shrink-0">
          <div className="relative h-48 overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg?height=300&width=600"}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>

          {post.quota && (
            <div className="absolute top-4 left-4 bg-[#4ade80] text-black px-3 py-1 rounded-full text-sm font-bold">
              Cuota {post.quota}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6 flex flex-col flex-grow min-h-0">
          <h3 className="font-bold text-white pb-2 mb-3 group-hover:text-[#4ade80] transition-colors text-base sm:text-lg leading-tight line-clamp-2">
            {post.title}
          </h3>

          <p className="text-gray-300 mb-4 leading-relaxed flex-grow text-sm sm:text-base overflow-hidden">
            {extractTextFromHTML(post.content)}
          </p>

          <div className="mt-auto flex-shrink-0 space-y-3">
            <Link
              href={`/${country}/blog/${post.slug || post.id}`}
              className="inline-flex items-center text-[#4ade80] hover:text-[#22c55e] font-medium transition-colors group text-sm sm:text-base"
            >
              VER MÁS
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center text-gray-400 text-xs sm:text-sm pt-2 border-t border-gray-700">
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
              <span className="truncate">{formatDate(post.date || post.updated_at)}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Grid dinámico de artículos */}
      <div className="space-y-4 sm:space-y-6">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex}>
            {row.type === "three-columns" && (
              <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {row.posts.map(renderCard)}
              </div>
            )}

            {row.type === "two-columns" && (
              <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">{row.posts.map(renderCard)}</div>
            )}

            {row.type === "one-column" && (
              <div className="grid gap-4 sm:gap-6 grid-cols-1 max-w-md mx-auto">{row.posts.map(renderCard)}</div>
            )}
          </div>
        ))}
      </div>

      {/* Información de paginación */}
      {blogData && (
        <div className="bg-[#111] rounded-lg p-4 sm:p-6">
          <div className="text-center text-gray-400 text-sm space-y-2">
            <p>
              Mostrando {blogData.meta.from || 0} - {blogData.meta.to || 0} de {blogData.meta.total} artículos
            </p>
            <p>
              Página {blogData.meta.current_page} de {blogData.meta.last_page}
            </p>
          </div>

          {/* Paginación */}
          {blogData.meta.last_page > 1 && (
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-2 mt-6">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={!blogData.links.prev}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-400 bg-[#222] rounded-md hover:bg-[#333] disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Anterior
              </button>

              <div className="flex space-x-1 overflow-x-auto">
                {blogData.meta.links
                  .filter((link) => link.label !== "&laquo; Previous" && link.label !== "Next &raquo;")
                  .map((link, index) => (
                    <button
                      key={index}
                      onClick={() => link.url && handlePageChange(Number.parseInt(link.label))}
                      className={`px-3 py-2 text-sm font-medium rounded-md flex-shrink-0 ${link.active ? "bg-[#4ade80] text-black" : "text-gray-400 bg-[#222] hover:bg-[#333]"
                        }`}
                    >
                      {link.label}
                    </button>
                  ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!blogData.links.next}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-400 bg-[#222] rounded-md hover:bg-[#333] disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
              >
                Siguiente
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
