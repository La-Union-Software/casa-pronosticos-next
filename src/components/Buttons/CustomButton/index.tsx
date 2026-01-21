"use client";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

interface ButtonProps {
  title: string;
}

export default function AccordionButton({ title }: ButtonProps) {
  return (
    <div className="w-full p-4 h-full">
      <div className="w-full mx-auto bg-white rounded-lg shadow-md">
        <button
          className="w-full flex items-center justify-between p-4 rounded-lg focus:outline-none bg-[#e7ecef] transition-shadow hover:shadow-lg"
        >
          <h3 className="text-lg text-primary-500 font-medium">{title}</h3>
          <ArrowRightIcon className="w-8 h-8 text-primary-200" />
        </button>
      </div>
    </div>
  );
}
