function setStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function getStorage<T>(key: string): T | null {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
}

function removeStorage(key: string): void {
  localStorage.removeItem(key);
}

function clearStorage(): void {
  localStorage.clear();
}

function convertToNumberFloat(arg: string): number | null {
  const number = parseFloat(arg);
  if (isNaN(number)) {
    return null;
  }
  return number;
}

export function getBgTailwind(nombre: string): string {
  console.log("Nombre recibido:", nombre);
  switch (nombre) {
    case "Codere":
      return "bg-[#79C000]";
    case "Betano":
      return "bg-[#FF3C00]";
    case "Betsson":
      return "bg-[#FF6600]";
    case "Bplay":
      return "bg-[#000000] border border-[#333]";
    case "divergana":
      return "bg-[#66cdf1]";
    case "Divergana":
      return "bg-[#66cdf1]";
    case "Easybet":
      return "bg-[#e63189]";

    default:
      return "bg-[#000000] border border-[#333]";
  }
}
