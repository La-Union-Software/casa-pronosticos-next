import { API_BASE_URL, getApiToken, countryToPanelMapping } from "../utils/api-config"

export interface State {
  id: number
  name: string
  code: string
  country_id: number
  created_at: string
  updated_at: string
}

export interface StatesResponse {
  data: State[]
}

export interface ApiError {
  message: string
}

export async function getStatesBettingHouses(country: string): Promise<StatesResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    const url = `${API_BASE_URL}/${panel}/states/betting-houses`

    console.log(`Fetching betting houses states from: ${url}`)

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
      throw new Error(
        errorData.message || `Error ${response.status}: No se pudieron obtener los estados para casas de apuestas`,
      )
    }

    return await response.json()
  } catch (error) {
    console.error("Error al obtener estados para casas de apuestas:", error)
    // Devolver datos vacíos en caso de error
    return { data: [] }
  }
}

export async function getStatesWelcomeBonuses(country: string): Promise<StatesResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    const url = `${API_BASE_URL}/${panel}/states/welcome-bonuses`

    console.log(`Fetching welcome bonuses states from: ${url}`)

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
      throw new Error(
        errorData.message || `Error ${response.status}: No se pudieron obtener los estados para bonos de bienvenida`,
      )
    }

    return await response.json()
  } catch (error) {
    console.error("Error al obtener estados para bonos de bienvenida:", error)
    // Devolver datos vacíos en caso de error
    return { data: [] }
  }
}
