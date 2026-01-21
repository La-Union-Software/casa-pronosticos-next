
"use client"
import { ReactNode, MouseEvent } from "react";

const bgStyles =
"bg-white hover:bg-primay-500 border border-primary-500";

interface ButtonProps {
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  title: string;
  textProps?: string;
  bgProps?: string;
  spacing?: string;
  disabled?: boolean;
}

export default function ButtonOutline({
    children,
    onClick = () => null,
    title,
    spacing = "",
    bgProps = bgStyles,
    textProps = "text-primary-500 text-sm font-semibold",
    disabled = false,
  }: ButtonProps) {
  return (
    
    <button
      disabled={disabled}
      type="submit"
      onClick={onClick}
      className={`flex flex-row items-center cursor-pointer rounded-md mb-2 ${spacing} px-3.5 py-2.5 ${textProps} shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${bgProps}`}
    >
      {title}
      {children}
    </button>
  )
}

