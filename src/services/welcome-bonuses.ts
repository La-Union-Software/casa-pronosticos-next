import { API_BASE_URL, getApiToken, countryToPanelMapping } from "../utils/api-config"

export interface WelcomeBonus {
  id: number
  name: string
  url: string
  featured: number
  betting_house_id: number
  state_id: number
  rating: number | null
  description: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
  betting_house: BettingHouse
  state: State
}

export interface BettingHouse {
  id: number
  name: string
  flag: string
  rating: number | null
  description_items: DescriptionItem[]
  image: string
  url: string
  tenant_id: number
  created_at: string
  updated_at: string
  deleted_at: string | null
  states: State[]
}

export interface State {
  id: number
  name: string
  code: string
  country_id: number
  created_at: string
  updated_at: string
  country?: Country
}

export interface Country {
  id: number
  name: string
  code: string
  phone_code: string
  created_at: string
  updated_at: string
}

export interface DescriptionItem {
  description_item: string
}

export interface WelcomeBonusesResponse {
  data: WelcomeBonus[]
}

export interface ApiError {
  message: string
}

export async function getWelcomeBonuses(
  country: string,
  featured = false,
  stateCode?: string,
): Promise<WelcomeBonusesResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    // Construir URL base
    const baseUrl = `${API_BASE_URL}/${panel}/welcome-bonuses`

    // Construir query parameters
    const params = new URLSearchParams()
    if (featured) {
      params.append("filter[featured]", "1")
    }
    if (stateCode) {
      params.append("filter[state.code]", stateCode)
    }

    const url = params.toString() ? `${baseUrl}?${params.toString()}` : baseUrl

    console.log(`Fetching bonuses from: ${url}`)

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
      throw new Error(errorData.message || `Error ${response.status}: No se pudieron obtener los bonos de bienvenida`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error al obtener bonos de bienvenida:", error)
    // Devolver datos vacíos en caso de error
    return { data: [] }
  }
}
