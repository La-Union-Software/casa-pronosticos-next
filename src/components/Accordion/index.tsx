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
      <div className="w-full mx-auto bg-white rounded-[14px] shadow-md ">
        <button
          className="w-full flex items-center justify-between p-4 rounded-lg focus:outline-none bg-[#E4E4E4]"
          onClick={toggleAccordion}
        >
          <h3 className="text-lg text-[#595959] font-semibold">{title}</h3>
          {isOpen ? (
            <MinusIcon className={`w-8 h-8 text-[#5C7E96]`} />
          ) : (
            <PlusIcon className={`w-8 h-8 text-[#5C7E96]`} />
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
            className="p-4 rounded-lg shadow-md overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
