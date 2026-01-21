// Mapeo de códigos de país a valores de panel para la API
export const countryToPanelMapping: { [key: string]: string } = {
  ar: "argentina",
  cl: "chile",
  pe: "peru",
  ec: "ecuador",
  co: "colombia",
}

// Mapeo de códigos de país a tokens de API
// Estos valores se reemplazarán por variables de entorno
export const getApiToken = (country: string): string => {
  switch (country) {
    case "ar":
      return process.env.NEXT_PUBLIC_API_TOKEN_ARGENTINA || "Rh3D1Z3jBGPPPuO71diDX49g6Nf9z4wFqAiSCLEh5c4a9bbc"
    case "cl":
      return process.env.NEXT_PUBLIC_API_TOKEN_CHILE || ""
    case "pe":
      return process.env.NEXT_PUBLIC_API_TOKEN_PERU || ""
    case "ec":
      return process.env.NEXT_PUBLIC_API_TOKEN_ECUADOR || ""
    case "co":
      return process.env.NEXT_PUBLIC_API_TOKEN_COLOMBIA || ""
    default:
      return process.env.NEXT_PUBLIC_API_TOKEN_ARGENTINA || "Rh3D1Z3jBGPPPuO71diDX49g6Nf9z4wFqAiSCLEh5c4a9bbc"
  }
}

// URL base de la API
export const API_BASE_URL = "https://admin.casadepronosticos.com/api"
export const API_BASE_URL_TEST = "https://admin-test.casadepronosticos.com/api"
