export interface Province {
  id: string
  name: string
  code: string
}

export const ARGENTINA_PROVINCES: Province[] = [
  { id: "A", name: "Salta", code: "A" },
  { id: "B", name: "Buenos Aires", code: "B" },
  { id: "C", name: "Ciudad Autónoma de Buenos Aires", code: "C" },
  { id: "D", name: "San Luis", code: "D" },
  { id: "E", name: "Entre Ríos", code: "E" },
  { id: "F", name: "La Rioja", code: "F" },
  { id: "G", name: "Santiago del Estero", code: "G" },
  { id: "H", name: "Chaco", code: "H" },
  { id: "J", name: "San Juan", code: "J" },
  { id: "K", name: "Catamarca", code: "K" },
  { id: "L", name: "La Pampa", code: "L" },
  { id: "M", name: "Mendoza", code: "M" },
  { id: "N", name: "Misiones", code: "N" },
  { id: "P", name: "Formosa", code: "P" },
  { id: "Q", name: "Neuquén", code: "Q" },
  { id: "R", name: "Río Negro", code: "R" },
  { id: "S", name: "Santa Fe", code: "S" },
  { id: "T", name: "Tucumán", code: "T" },
  { id: "U", name: "Chubut", code: "U" },
  { id: "V", name: "Tierra del Fuego, Antártida e Islas del Atlántico Sur", code: "V" },
  { id: "W", name: "Corrientes", code: "W" },
  { id: "X", name: "Córdoba", code: "X" },
  { id: "Y", name: "Jujuy", code: "Y" },
  { id: "Z", name: "Santa Cruz", code: "Z" },
]

// Función helper para obtener provincia por código
export function getProvinceByCode(code: string): Province | undefined {
  return ARGENTINA_PROVINCES.find((province) => province.code === code)
}

// Función helper para obtener provincia por ID
export function getProvinceById(id: string): Province | undefined {
  return ARGENTINA_PROVINCES.find((province) => province.id === id)
}
