"use client";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function Chip({
  label,
  bg = "bg-pink-500",
  onClick = () => null,
  isClick = true,
  edit,
}: any) {
  const isArray = Array.isArray(label);
  const chipBg = typeof bg === "object" ? bg : { 0: bg, 1: bg };

  return (
    <>
      {isArray ? (
        label.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center rounded-[20px] ${label.length === 2 ? 'py-1' : index === 0 ? 'py-2' : 'py-1'} ${chipBg[index] || bg} px-3 mb-1 ${index !== 0 ? "mt-1" : ""} ${edit}`}
          >
            <h3 className="text-xs leading-none text-white">{item}</h3>
            {isClick && (
              <span className="cursor-pointer ml-1" onClick={onClick}>
                <XMarkIcon className="w-4 text-white" />
              </span>
            )}
          </div>
        ))
      ) : (
        <div
          className={`flex flex-row ${isClick ? "justify-between" : "justify-center"} items-center rounded-[20px] py-2 ${bg} px-3 ${edit}`}
        >
          <h3 className="text-xs leading-none text-white">{label}</h3>
          {isClick && (
            <span className="cursor-pointer ml-1" onClick={onClick}>
              <XMarkIcon className="w-4 text-white" />
            </span>
          )}
        </div>
      )}
    </>
  );
}
