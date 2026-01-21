"use client"
import { ReactNode, MouseEvent } from "react";

const borderStyles = "border-2 border-[#5C7E96]"; // Add border with color #5C7E96
const transparentBg = "bg-transparent"; // Set background to transparent
const shadowStyles = "drop-shadow-[0_4px_6px_rgba(92,126,150,0.3)]"; // Apply drop shadow

interface ButtonProps {
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  title: string;
  textProps?: string;
  bgProps?: string;
  spacing?: string;
  disabled?: boolean;
  edit?: string;
}

export default function Button({
    children,
    onClick = () => null,
    title,
    edit,
    spacing = "",
    bgProps = `${transparentBg} ${borderStyles}`,
    textProps = "text-[#5C7E96] text-[12px] font-semibold", 
    disabled = false,
  }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      type="submit"
      onClick={onClick}
      className={`flex flex-row items-center cursor-pointer rounded-[40px] mb-2 ${spacing} px-8 py-4 ${textProps} ${bgProps} ${shadowStyles} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${edit}`}
    >
      {title}
      {children}
    </button>
  )
}
