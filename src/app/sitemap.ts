// app/sitemap.ts
import type { MetadataRoute } from "next";
import {
  API_BASE_URL,
  API_BASE_URL_TEST,
  countryToPanelMapping,
  getApiToken,
} from "../utils/api-config";

// export const revalidate = 0; // no cache (dinámico en cada request)
// export const revalidate = 60 * 60 * 24 * 7; // 7 días en segundos
export const revalidate = 60 * 60 * 24; // 1 día en segundos
// o: export const dynamic = "force-dynamic";

interface BlogPost {
  id: number;
  title: string;
  image: string | null;
  date: string | null;              // fecha del post (puede ser distinta a created_at)
  quota: number | null;
  content: string | null;
  status: string;
  tenant_id: number;
  created_at: string | null;        // formato ISO, ej: "2019-08-24T14:15:22Z"
  updated_at: string | null;        // formato ISO
  slug: string;
  deleted_at: string | null;
  meta: any[] | null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.casadepronosticos.com";

  const panel = countryToPanelMapping["argentina"];
  const token = getApiToken("ar");
  const page = 1;

  // Traé los posts desde tu API / DB
  const res = await fetch(`${API_BASE_URL}/${panel}/posts/all`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });
  // Llega de respuesta un objeto que adentro tiene un array "data" con los posts y sus propiedades, como obtengo el slug y la fecha?
  const dataPosts: { data: BlogPost[] } = await res.json();
  const { data } = dataPosts;

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: "https://www.casadepronosticos.com/",
      priority: 1.0,
      changeFrequency: "daily",
    },
    {
      url: "https://www.casadepronosticos.com/ar",
      priority: 0.9,
      changeFrequency: "daily",
    },
    {
      url: "https://www.casadepronosticos.com/ar/blog",
      priority: 0.7,
      changeFrequency: "weekly",
    },
    {
      url: "https://www.casadepronosticos.com/ar/bonuses",
      priority: 0.8,
      changeFrequency: "weekly",
    },
    {
      url: "https://www.casadepronosticos.com/ar/promotion-landing",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: "https://www.casadepronosticos.com/ar/predictions",
      priority: 0.8,
      changeFrequency: "daily",
    },
    {
      url: "https://www.casadepronosticos.com/ar/bookmakers",
      priority: 0.8,
      changeFrequency: "weekly",
    },
    {
      url: "https://www.casadepronosticos.com/ar/register",
      priority: 0.7,
      changeFrequency: "monthly",
    },
    // { url: `${baseUrl}/`, priority: 1.0, changeFrequency: "daily" },
    // { url: `${baseUrl}/ar`, priority: 0.9, changeFrequency: "daily" },
  ];

  const postUrls: MetadataRoute.Sitemap = data.map((p) => ({
    url: `${baseUrl}/ar/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date).toISOString() : undefined,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // console.log("🚀 ~ sitemap ~ postUrls:", postUrls)

  return [...staticUrls, ...postUrls];
}
