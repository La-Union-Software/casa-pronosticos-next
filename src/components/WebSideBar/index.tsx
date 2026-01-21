"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Menus from "./Menus";

import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/outline";
import { logout } from "@/actions/auth";
import toast from "react-hot-toast";

interface Props {
  onItemClick?: () => void;
}

export default function WebSideBar({ onItemClick }: Props) {
  // const { userData } = useSelector((state) => state.auth);
  const path = usePathname();
  const [open, setOpen] = useState(true);
  const router = useRouter();

  // useEffect(() => {
  //   if (userData?.length === 0) {
  //     // Lllamar un action que traiga la data del user
  //   }
  // }, [userData]);

  const handleItemClick = () => {
    if (window.innerWidth < 1023) {
      setOpen(false);
      if (onItemClick) {
        onItemClick();
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/login");
    toast.success("Sesión Cerrada");
  };

  const sidebarVariants = {
    open: {
      x: 0,
      transition: { duration: 0.5 },
    },
    closed: {
      x: -300,
      transition: { duration: 0.5 },
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="sidebar"
          variants={sidebarVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="flex-1 px-3 bg-[#2F2E41] pt-1"
        >
          <ul className="space-y-2 pb-2">
            {Menus.map((menu, index) => (
              <Link key={index} href={`${menu?.route}`}>
                <motion.li
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`${
                    path === menu?.route
                      ? "border-r-8 bg-[rgba(255,255,255,0.17)] border-primary-500  text-white rounded-md "
                      : ""
                  } text-gray-300 text-sm flex flex-row items-center cursor-pointer p-2 hover:bg-[rgba(255,255,255,0.17)] rounded-md ${
                    menu?.gap ? "mt-9" : "mt-2"
                  }`}
                  onClick={handleItemClick}
                >
                  {menu?.icon}
                  <span className={` font-semibold ml-4  `}>{menu?.title}</span>
                </motion.li>
              </Link>
            ))}

            <motion.li
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: Menus.length * 0.1 }}
              onClick={handleLogout}
              className={`text-gray-300 text-sm flex flex-row items-center mt-5 cursor-pointer p-2 hover:bg-[rgba(255,255,255,0.17)] rounded-md`}
            >
              <ArrowRightStartOnRectangleIcon className="w-[25px]" />
              <span
                className={`${
                  !open && "hidden"
                } font-semibold ml-4 origin-left duration-200 `}
              >
                Cerrar sesión
              </span>
            </motion.li>
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}