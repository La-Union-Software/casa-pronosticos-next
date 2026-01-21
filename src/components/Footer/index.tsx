import Link from "next/link";
import Image from "next/image";
import pbaLogo from "@/assets/images/logo_loteria_pba.webp"
import santafeLogo from "@/assets/images/loteria_santafe.webp"
import cordobaLogo from "@/assets/images/loteria_cordoba.webp"
import ciudadLogo from "@/assets/images/loteria_ciudad.svg"
import lariojaLogo from "@/assets/images/la_rioja.svg"
import mendozaLogo from "@/assets/images/mendoza.svg"
import sanluisLogo from "@/assets/images/san_luis.svg"
import loteriaMisiones from "@/assets/images/loteria_misiones.svg"
import { Instagram, Facebook, Youtube } from "lucide-react"

export default function Footer({ params, countryName = "Argentina" }: any) {
    return (
        <footer className="bg-[#0e0e0e] py-8 text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Casa de Pronósticos</h3>
                        <p className="text-sm text-[#4ade80]">
                            Tu guía para encontrar las mejores casas de apuestas y bonos en {countryName}.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Nuestras Redes</h3>
                        <div className="flex space-x-4">
                            <Link href="#">
                                <Instagram className="h-8 w-8 text-[#4ade80]" />
                            </Link>
                            <Link href="#">
                                <Facebook className="h-8 w-8 text-[#4ade80]" />
                            </Link>
                            <Link href="#">
                                <Youtube className="h-8 w-8 text-[#4ade80]" />
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Países</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li>
                                <Link href="/ar" className="hover:text-[#4ade80]">
                                    Argentina
                                </Link>
                            </li>
                            <li>
                                <Link href="/cl" className="hover:text-[#4ade80]">
                                    Chile
                                </Link>
                            </li>
                            <li>
                                <Link href="/pe" className="hover:text-[#4ade80]">
                                    Perú
                                </Link>
                            </li>
                            <li>
                                <Link href="/ec" className="hover:text-[#4ade80]">
                                    Ecuador
                                </Link>
                            </li>
                            <li>
                                <Link href="/co" className="hover:text-[#4ade80]">
                                    Colombia
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Legal</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li>
                                <Link href="/terms" className="hover:text-[#4ade80]">
                                    Términos y Condiciones
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="hover:text-[#4ade80]">
                                    Política de Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link href="/ar/promotion-landing" className="hover:text-[#4ade80]">
                                    Promo Bplay
                                </Link>
                            </li>
                            <li>
                                <Link href="/cookies" className="hover:text-[#4ade80]">
                                    Política de Cookies
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* WhatsApp Button */}
                <Link
                    href="https://wa.me/+5492477382519"
                    className="fixed bottom-8 right-8 bg-green-500 text-white p-2 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 w-14 h-14 flex items-center justify-center"
                    aria-label="Contact us on WhatsApp"
                >
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                    </svg>
                </Link>

                {/* Lottery Logos Row */}
                <div className="mt-8 pt-6 border-t border-[#222]">
                    <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                        <Image
                            src={pbaLogo}
                            alt="Lotería Buenos Aires"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={santafeLogo}
                            alt="Lotería de Santa Fe"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={cordobaLogo}
                            alt="Lotería de Córdoba"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={ciudadLogo}
                            alt="Ciudad de Buenos Aires"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={lariojaLogo}
                            alt="Ciudad de La Rioja"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={sanluisLogo}
                            alt="Ciudad de San Luis"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={mendozaLogo}
                            alt="Ciudad de Mendoza"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                        <Image
                            src={loteriaMisiones}
                            alt="Ciudad de Misiones"
                            className="h-[52px] w-auto max-w-[175px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                        />
                    </div>
                </div>

                <div className="mt-8 border-t border-[#222] pt-6 text-center text-sm text-gray-300">
                    <p>© {new Date().getFullYear()} Casa de Pronósticos. Todos los derechos reservados.</p>
                    <p className="mt-2">Solo para mayores de 18 años. El Juego Compulsivo es Perjudicial para vos y tu Familia.</p>
                </div>

            </div>
        </footer>
    )
}

