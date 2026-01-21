export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowLeft, Share2 } from "lucide-react"
import NavbarMain from "../../../../components/NavbarMain"
import CountryNavigation from "../../../../components/CountryNavigation"
import { getBlogPost } from "../../../../services/blog"
import { getCountryName } from "../../../../utils/countries"
import { notFound } from "next/navigation"
import Footer from "@/components/Footer"
import RichHtml from "../ui/rich-html"

interface BlogPostPageProps {
  params: {
    country: string
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    const post = await getBlogPost(params.country, params.slug)
    const countryName = getCountryName(params.country)

    if (!post) {
      return {
        title: "Artículo no encontrado | Casa de Apuestas",
        description: "El artículo que buscas no está disponible.",
      }
    }

    const { meta } = post
    // turboconsole de meta
    // console.log("Post meta >>>>>>>>> ******** $$$$$$$$$$$:", meta, post)

    // 🔹 Limpieza del HTML en SSR (sin usar document)
    const plainText = post.content
      .replace(/<[^>]*>/g, "") // elimina etiquetas HTML
      .replace(/\s+/g, " ")    // compacta espacios
      .trim()

    const description =
      plainText.length > 0
        ? plainText.substring(0, 160) // límite recomendado para SEO
        : "Artículo del blog de Casa de Apuestas"

    return {
      title: `${post.title} - ${countryName} | Casa de Apuestas`,
      description,
      keywords: `${meta?.keywords || "blog apuestas"}`,
      openGraph: {
        title: `${post.title} - ${countryName} | Casa de Apuestas`,
        description: `${meta?.description || description}`,
        images: [
          {
            url: post.image || "/placeholder.svg?height=600&width=1200",
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${post.title} - ${countryName} | Casa de Apuestas`,
        description: `${meta?.description || description}`,
        images: [post.image || "/placeholder.svg?height=600&width=1200"],
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "Blog | Casa de Apuestas",
      description: "Artículos y noticias sobre apuestas deportivas",
    }
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  console.log("BlogPostPage params:", params)

  const post = await getBlogPost(params.country, params.slug)
  console.log("Retrieved post:", post)

  const countryName = getCountryName(params.country)

  if (!post) {
    console.log("Post not found, redirecting to 404")
    notFound()
  }

  const formatDate = (isoDate: string) => {
    const [y, m, d] = isoDate.split("-");
    return `${d.padStart(2, "0")}/${m.padStart(2, "0")}/${y}`;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <NavbarMain />

      {/* Country Navigation */}
      <CountryNavigation />

      <div className="container mx-auto px-4 py-8">


        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href={`/${params.country}/blog`}
            className="inline-flex items-center text-[#4ade80] hover:text-[#22c55e] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al Blog
          </Link>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center text-gray-400">
                <Calendar className="h-5 w-5 mr-2" />
                {formatDate(post.date || post.updated_at)}
              </div>

              <button className="flex items-center text-gray-400 hover:text-[#4ade80] transition-colors">
                <Share2 className="h-5 w-5 mr-2" />
                Compartir
              </button>
            </div>

            {post.quota && (
              <div className="inline-block bg-[#4ade80] text-black px-4 py-2 rounded-full text-sm font-bold mb-6">
                Cuota {post.quota}
              </div>
            )}
          </header>

          {/* Featured Image */}
          <div className="relative w-full h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg?height=600&width=1200"}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Content */}
          <RichHtml html={post.content} />

          {/* Article Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-700">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-400">
                Publicado el {formatDate(post.date || post.updated_at)} en {countryName}
              </div>

              <Link
                href={`/${params.country}/blog`}
                className="inline-flex items-center text-[#4ade80] hover:text-[#22c55e] font-medium transition-colors"
              >
                Ver más artículos
                <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
              </Link>
            </div>
          </footer>
        </article>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-[#4ade80] to-[#22c55e] rounded-lg p-8 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-black mb-4">¿Te gustó este artículo?</h3>
          <p className="text-black/80 mb-6 max-w-2xl mx-auto">
            Únete a nuestra comunidad y accede a más contenido exclusivo, análisis detallados y las mejores ofertas de
            casas de apuestas.
          </p>
          <Link
            href={`/${params.country}/register`}
            className="inline-block bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Registrarse Gratis
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
