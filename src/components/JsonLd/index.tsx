import Script from "next/script"

interface JsonLdProps {
  data: Record<string, any>
}

export default function JsonLd({ data }: JsonLdProps) {
  return <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

// 🎯 STRUCTURED DATA PARA SEO
export function OrganizationJsonLd() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Casa de Pronósticos",
    url: "https://casadepronosticos.com",
    logo: "https://casadepronosticos.com/logo.png",
    description: "Plataforma líder en análisis de casas de apuestas y pronósticos deportivos en Latinoamérica",
    sameAs: ["https://twitter.com/casadepronosticos", "https://facebook.com/casadepronosticos"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "Spanish",
    },
  }

  return <JsonLd data={organizationData} />
}

export function WebsiteJsonLd() {
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Casa de Pronósticos",
    url: "https://casadepronosticos.com",
    description: "Encuentra las mejores casas de apuestas, bonos exclusivos y pronósticos deportivos",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://casadepronosticos.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  return <JsonLd data={websiteData} />
}
