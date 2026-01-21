"use client"
import { ReactNode, MouseEvent } from "react";

interface CardProps {
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  borderColor?: string;
  borderWidth?: string;
  height?: string;
  bgColor?: string;
  childrenPosition?: string;
  additionalProps?: string;
}


export default function Card({
    children,
    onClick = () => null,
    borderColor = "border-slate-400",
    borderWidth = "border-2",
    height = "h-full",
    bgColor = "bg-white",
    childrenPosition = "flex-col justify-center items-center",
    additionalProps = "",
  }: CardProps) {
    const classes = `flex ${childrenPosition} rounded-[21px] ${bgColor} ${additionalProps} ${borderColor} ${borderWidth} ${height} shadow-[0px_4px_12px_rgba(0,0,0,0.3)] w-full`;
    return (
      <div onClick={onClick} className={classes}>
        {children}
      </div>
    );
  }