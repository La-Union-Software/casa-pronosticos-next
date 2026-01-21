"use client";
import { ReactElement } from "react";
import {
  HomeIcon,
  DocumentTextIcon,
  BookOpenIcon,
  ArrowRightStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

interface Menu {
  path: string;
  submenu: any;
  title: string;
  icon: ReactElement;
  gap?: boolean;
  route: string;
  onClick?: () => void;
}



const handleLogout = async () => {
console.log("hola")
};


const Menus: Menu[] = [
  {
    title: "Inicio",
    icon: <HomeIcon className="w-[25px] mr-2" />,
    gap: true,
    route: "/admin",
    path: "",
    submenu: undefined
  },
  {
    title: "Posteos",
    icon: <BookOpenIcon className="w-[25px] mr-2" />,
    route: "/admin/posts",
    path: "",
    submenu: undefined
  },
  {
    title: "Salir",
    icon: <ArrowRightStartOnRectangleIcon className="w-[25px] mr-2" />,
    route: "/login",
    path: "",
    onClick: handleLogout,
    submenu: undefined
  }
];

export default Menus;