"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import bannerLanding from "@/assets/images/banner_landing_promo.png"
import bannerLandingMobile from "@/assets/images/banner_mobile.png"
import Link from "next/link"

export default function LandingPage() {
    const cities = ["Buenos Aires", "CABA", "Santa Fe", "Córdoba", "Mendoza"]

    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            {/* Full Screen Banner Background */}
            <div className="absolute inset-0 hidden md:block">
                <Image
                    src={bannerLanding}
                    alt="bplay - Registrate y recibí nuestro bono de bienvenida"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Mobile Banner - Hidden on desktop */}
            <div className="absolute inset-0 block md:hidden">
                <Image
                    src={bannerLandingMobile}
                    alt="bplay - Registrate y recibí nuestro bono de bienvenida"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Buttons positioned below the dotted line of BONO DE BIENVENIDA */}
            <div className="absolute mt-8 top-1/2 right-8 md:right-16 lg:right-32 transform translate-y-8 md:translate-y-12 hidden md:block">
                <div className="w-64 md:w-80 lg:w-96">
                    {/* First row - 2 buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <Link href="https://pba.bplay.bet.ar/register?memberid=10163&sourceid=106">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[0]}
                            </Button>
                        </Link>

                        <Link href="https://caba.bplay.bet.ar/register?memberid=37&sourceid=40">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[1]}
                            </Button>
                        </Link>
                    </div>

                    {/* Second row - 2 buttons */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                        <Link href="https://santafe.bplay.bet.ar/register?memberid=10154&sourceid=41">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[2]}
                            </Button>
                        </Link>

                        <Link href="https://cordoba.bplay.bet.ar/register?memberid=21&sourceid=32">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[3]}
                            </Button>
                        </Link>
                        <Link href="https://mendoza.bplay.bet.ar/es/register?aff=casadepronosticos">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[4]}
                            </Button>
                        </Link>

                    </div>

                    {/* Third row - 1 centered button */}
                    {/* <div className="flex justify-center">


                    </div> */}
                </div>
            </div>


            {/* Mobile Buttons - Positioned below the BONO DE BIENVENIDA text on mobile banner */}
            <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 translate-y-8 block md:hidden">
                <div className="w-80 px-4">
                    {/* First row - 2 buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <Link href="https://pba.bplay.bet.ar/register?memberid=10163&sourceid=106">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[0]}
                            </Button>
                        </Link>
                        <Link href="https://caba.bplay.bet.ar/register?memberid=37&sourceid=40">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[1]}
                            </Button>
                        </Link>
                    </div>

                    {/* Second row - 2 buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <Link href="https://santafe.bplay.bet.ar/register?memberid=10154&sourceid=41">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[2]}
                            </Button>
                        </Link>
                        <Link href="https://cordoba.bplay.bet.ar/register?memberid=21&sourceid=32">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[3]}
                            </Button>
                        </Link>

                        <Link href="https://mendoza.bplay.bet.ar/es/register?aff=casadepronosticos">
                            <Button className="w-full h-10 md:h-12 bg-[#00ff88] hover:bg-[#00e67a] text-black font-semibold text-xs md:text-sm rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                                {cities[4]}
                            </Button>
                        </Link>

                    </div>

                    {/* Third row - 1 centered button */}
                    <div className="flex justify-center w-full">


                    </div>
                </div>
            </div>
        </div>
    )
}
