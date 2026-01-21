"use client"
import type { ReactNode, MouseEvent } from "react"
import { useRouter } from "next/navigation"

// Updated default styles to match the desired slate theme
const primaryStyles = "bg-slate-600 hover:bg-slate-700 focus-visible:outline-slate-700 text-white"

const secondaryStyles = "border border-gray-300 text-gray-700 hover:bg-gray-100 focus-visible:outline-gray-300 bg-white"

interface ButtonProps {
  children?: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  title: string
  textProps?: string
  bgProps?: string
  route?: string
  spacing?: string
  disabled?: boolean
  edit?: string
  type?: "submit" | "button" | "reset"
  variant?: "primary" | "secondary"
}

export default function Button({
  children,
  onClick = () => null,
  title,
  route,
  edit,
  spacing = "",
  bgProps,
  textProps,
  disabled = false,
  type = "submit",
  variant = "primary",
}: ButtonProps) {
  const router = useRouter()

  // Set default styles based on variant
  const defaultBgProps = variant === "primary" ? primaryStyles : secondaryStyles
  bgProps = bgProps || defaultBgProps

  // No need for separate textProps as text color is included in the style variables
  textProps = textProps || ""

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (route) {
      router.push(route)
    }
    if (onClick) {
      onClick(event)
    }
  }

  return (
    <button
      disabled={disabled}
      type={type}
      onClick={handleClick}
      className={`flex items-center gap-2 rounded-lg px-6 py-2 ${spacing} ${textProps} 
        shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 
        ${bgProps} ${edit} transition-colors ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      {title}
      {children}
    </button>
  )
}

