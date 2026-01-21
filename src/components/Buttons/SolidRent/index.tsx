"use client";
import { ReactNode, MouseEvent } from "react";
import { useRouter } from "next/navigation";

const bgStyles =
  "bg-primary-500 hover:bg-primary-200 focus-visible:outline-primary-200";

interface ButtonProps {
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  title: string;
  route?: string;
  textProps?: string;
  bgProps?: string;
  spacing?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  title,
  route,
  spacing = "",
  bgProps = bgStyles,
  textProps = "text-sm font-semibold text-white",
  disabled = false,
}: ButtonProps) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (route) {
      router.push(route);
    }
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      disabled={disabled}
      type="button" // Cambié de "submit" a "button" para evitar conflictos con formularios
      onClick={handleClick}
      className={`flex flex-row items-center cursor-pointer rounded-md mb-2 ${spacing} px-3.5 py-2.5 ${textProps} shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${bgProps}`}
    >
      {title}
      {children}
    </button>
  );
}