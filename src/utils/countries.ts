// Lista de países válidos
export const validCountries = ["ar", "cl", "pe", "ec", "co"]

// Mapeo de códigos de país a nombres completos
export const countryNames: { [key: string]: string } = {
  ar: "Argentina",
  cl: "Chile",
  pe: "Perú",
  ec: "Ecuador",
  co: "Colombia",
}

// Mapeo de códigos de país ISO a nuestros códigos (AMPLIADO)
export const countryMapping: { [key: string]: string } = {
  // Países principales
  AR: "ar", // Argentina
  CL: "cl", // Chile
  PE: "pe", // Perú
  EC: "ec", // Ecuador
  CO: "co", // Colombia

  // Países que van a Argentina
  UY: "ar", // Uruguay
  PY: "ar", // Paraguay
  BO: "ar", // Bolivia
  BR: "ar", // Brasil

  // Países que van a Colombia
  VE: "co", // Venezuela
  PA: "co", // Panamá

  // Otros países de la región
  MX: "co", // México -> Colombia
  GT: "co", // Guatemala -> Colombia
  CR: "co", // Costa Rica -> Colombia
  NI: "co", // Nicaragua -> Colombia
  HN: "co", // Honduras -> Colombia
  SV: "co", // El Salvador -> Colombia

  // Países de habla hispana en general
  ES: "ar", // España -> Argentina
  US: "ar", // Estados Unidos -> Argentina (por defecto)
}

// Función para validar si un país es válido
export function isValidCountry(country: string): boolean {
  return validCountries.includes(country)
}

// Función para obtener el nombre completo de un país
export function getCountryName(countryCode: string): string {
  return countryNames[countryCode] || "Argentina"
}

// Función para mapear un código ISO a nuestro código
export function mapCountryCode(isoCode: string): string {
  return countryMapping[isoCode] || "ar"
}

// Función para detectar país por zona horaria (adicional)
export function detectCountryByTimezone(): string {
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    console.log(`🕐 Zona horaria detectada: ${timezone}`)

    // Mapeo de zonas horarias a países
    const timezoneMapping: { [key: string]: string } = {
      "America/Argentina/Buenos_Aires": "ar",
      "America/Argentina/Cordoba": "ar",
      "America/Argentina/Mendoza": "ar",
      "America/Santiago": "cl",
      "America/Lima": "pe",
      "America/Guayaquil": "ec",
      "America/Bogota": "co",
      "America/Montevideo": "ar", // Uruguay -> Argentina
      "America/Asuncion": "ar", // Paraguay -> Argentina
      "America/La_Paz": "ar", // Bolivia -> Argentina
      "America/Caracas": "co", // Venezuela -> Colombia
    }

    return timezoneMapping[timezone] || "ar"
  } catch (error) {
    console.log("❌ Error detectando zona horaria:", error)
    return "ar"
  }
}
