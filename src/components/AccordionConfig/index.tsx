"use client";
import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { PlusIcon, MinusIcon } from "@heroicons/react/24/outline";

interface Props {
  children: ReactNode;
  title: string;
}


export default function Accordion({ children, title }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="w-full mx-auto bg-white rounded-[8px] shadow-[0px_0px_6px_rgba(0,0,0,0.4)]">
        <button
          className="w-full flex items-center justify-between p-6 rounded-lg focus:outline-none"
          onClick={toggleAccordion}
        >
          <h3 className="text-sm text-[#5C7E96] font-semibold">{title}</h3>
          {isOpen ? (
            <MinusIcon className={`w-5 h-5 text-[#5C7E96]`} />
          ) : (
            <PlusIcon className={`w-5 h-5 text-[#5C7E96]`} />
          )}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 rounded-lg shadow-[0px_0px_6px_rgba(0,0,0,0.4)] overflow-hidden bg-[#F5F5F5] "
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
