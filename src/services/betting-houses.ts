import { API_BASE_URL, getApiToken, countryToPanelMapping } from "../utils/api-config"

export interface BettingHouse {
  id: number
  name: string
  flag: string
  rating: number
  description_items: DescriptionItem[]
  image: string
  url: string
  tenant_id: number
  created_at: string
  updated_at: string
  deleted_at: string | null
  states?: State[]
}

export interface State {
  id: number
  name: string
  code: string
  country_id: number
}

export interface DescriptionItem {
  description_item: string
}

export interface BettingHousesResponse {
  data: BettingHouse[]
}

export interface ApiError {
  message: string
}

export async function getBettingHouses(country: string, stateCode?: string): Promise<BettingHousesResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    // Construir URL con filtro de estado si es necesario
    const baseUrl = `${API_BASE_URL}/${panel}/betting-houses`
    const url = stateCode ? `${baseUrl}?filter[states.code]=${stateCode}` : baseUrl

    console.log(`Fetching betting houses from: ${url}`)

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 3600 }, // Revalidar cada hora
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json()
      throw new Error(errorData.message || `Error ${response.status}: No se pudieron obtener las casas de apuestas`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error al obtener casas de apuestas:", error)
    // Devolver datos vacíos en caso de error
    return { data: [] }
  }
}
