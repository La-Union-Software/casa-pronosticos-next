import { API_BASE_URL, countryToPanelMapping, getApiToken } from "../utils/api-config"

export interface RegisterData {
  name: string
  email: string
  phone: string
  city: string
  postal_code: string
  state: string
  state_id: string
  password: string
  password_confirmation: string
}

export interface RegisterResponse {
  message?: string
  data?: any
}

export async function registerUser(data: RegisterData, country: string): Promise<RegisterResponse> {
  try {
    const panel = countryToPanelMapping[country] || "argentina"
    const token = getApiToken(country)

    const response = await fetch(`${API_BASE_URL}/${panel}/users`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || `Error ${response.status}: ${response.statusText}`)
    }

    return result
  } catch (error) {
    console.error("Error en registerUser:", error)
    throw error
  }
}
