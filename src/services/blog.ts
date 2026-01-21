export interface BlogPost {
  id: number
  title: string
  image: string
  date: string
  quota: number
  content: string
  status: string
  tenant_id: number
  created_at: string
  updated_at: string
  slug: string
  meta: {
    keywords: string
    description: string
  }
}

export interface PaginationLinks {
  first: string
  last: string
  prev: string | null
  next: string | null
}

export interface PaginationMeta {
  current_page: number
  from: number | null
  last_page: number
  links: Array<{
    url: string | null
    label: string
    active: boolean
  }>
  path: string
  per_page: number
  to: number | null
  total: number
}

export interface BlogResponse {
  data: BlogPost[]
  links: PaginationLinks
  meta: PaginationMeta
}

import { API_BASE_URL, API_BASE_URL_TEST, countryToPanelMapping, getApiToken } from "../utils/api-config"

export async function getBlogPosts(country: string, page = 1): Promise<BlogResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    console.log(`Fetching blog posts for ${country} (panel: ${panel})`)
    console.log(`URL: ${API_BASE_URL}/${panel}/posts?page=${page}`)

    const response = await fetch(`${API_BASE_URL}/${panel}/posts?page=${page}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`)
    }

    const result: BlogResponse = await response.json()
    console.log("Blog API Response:", result)

    return result
  } catch (error) {
    console.error("Error fetching blog posts:", error)
    return {
      data: [],
      links: {
        first: "",
        last: "",
        prev: null,
        next: null,
      },
      meta: {
        current_page: 1,
        from: null,
        last_page: 1,
        links: [],
        path: "",
        per_page: 15,
        to: null,
        total: 0,
      },
    }
  }
}

export async function getBlogPost(country: string, slug: string): Promise<BlogPost | null> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    console.log(`Fetching blog post for ${country} (panel: ${panel}), slug: ${slug}`)

    // Primero intentamos con el slug
    let url = `${API_BASE_URL}/${panel}/posts/${slug}`
    console.log(`Trying URL: ${url}`)

    let response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    // Si no funciona con slug, intentamos con ID
    if (!response.ok && !isNaN(Number(slug))) {
      console.log(`Slug failed, trying with ID: ${slug}`)
      url = `${API_BASE_URL}/${panel}/posts/${slug}`
      response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
    }

    if (!response.ok) {
      console.error(`Error ${response.status}: ${response.statusText}`)
      return null
    }

    const result = await response.json()
    console.log("Blog Post API Response:", result)

    // La respuesta puede venir como { data: post } o directamente como post
    return result.data || result
  } catch (error) {
    console.error("Error fetching blog post:", error)
    return null
  }
}

export async function getPreviewBlogPost(country: string, slug: string): Promise<BlogPost | null> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    console.log(`Fetching blog post for ${country} (panel: ${panel}), slug: ${slug}`)

    // Primero intentamos con el slug
    let url = `${API_BASE_URL}/${panel}/posts/preview/${slug}`
    console.log(`Trying URL: ${url}`)

    let response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    // Si no funciona con slug, intentamos con ID
    // if (!response.ok && !isNaN(Number(slug))) {
    //   console.log(`Slug failed, trying with ID: ${slug}`)
    //   url = `${API_BASE_URL}/${panel}/posts/${slug}`
    //   response = await fetch(url, {
    //     method: "GET",
    //     headers: {
    //       Accept: "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //   })
    // }

    if (!response.ok) {
      console.error(`Error ${response.status}: ${response.statusText}`)
      return null
    }

    const result = await response.json()
    console.log("Blog Post Preview API Response:", result)

    // La respuesta puede venir como { data: post } o directamente como post
    return result.data || result
  } catch (error) {
    console.error("Error fetching blog post:", error)
    return null
  }
}
