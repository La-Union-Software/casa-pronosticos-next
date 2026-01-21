import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { countryMapping } from './utils/countries';

const PUBLIC_FILE = /\.(.*)$/;

// Función para obtener el país desde la IP
async function getCountryFromIp(req: NextRequest): Promise<string | undefined> {
  try {
    const ip = req.ip || req.headers.get('x-forwarded-for')?.split(',')[0].trim();
    if (!ip) return undefined;

    const response = await fetch(`https://ipapi.co/${ip}/json/`, {
      headers: {
        'User-Agent': 'API',
      },
    });

    if (!response.ok) return undefined;

    const data = await response.json();
    return data.country_code;
  } catch (error) {
    console.error('Error fetching IP geolocation:', error);
    return undefined;
  }
}

// Función para obtener el país desde el header Accept-Language
function getCountryFromLanguage(req: NextRequest): string | undefined {
  const languages = req.headers.get('accept-language');
  if (!languages) return undefined;

  const language = languages.split(',')[0].split('-')[1]?.toUpperCase();
  return language;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Evitar que el middleware se ejecute para archivos públicos, rutas de API o de Next.js
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 1. Obtener el país desde la cookie si existe
  const savedCountry = req.cookies.get('preferred-country')?.value;
  if (savedCountry && countryMapping[savedCountry.toUpperCase()]) {
    if (pathname === '/') {
        const url = req.nextUrl.clone();
        url.pathname = `/${savedCountry}`;
        return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // 2. Detección en el servidor
  const countryCodeFromIp = await getCountryFromIp(req);
  const countryCodeFromLanguage = getCountryFromLanguage(req);

  const countryCode = countryCodeFromIp || countryCodeFromLanguage || 'AR';
  const mappedCountry = countryMapping[countryCode.toUpperCase()] || 'ar';

  // 3. Redirección y guardado de cookie
  if (pathname === '/') {
    const url = req.nextUrl.clone();
    url.pathname = `/${mappedCountry}`;
    const response = NextResponse.redirect(url);
    response.cookies.set('preferred-country', mappedCountry, { maxAge: 60 * 60 * 24 * 30 }); // 30 días
    return response;
  }

  return NextResponse.next();

}
