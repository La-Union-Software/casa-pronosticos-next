import { ReactElement } from "react";
import {
  HomeIcon,
  CurrencyDollarIcon,
  Cog6ToothIcon,
  HomeModernIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  UsersIcon,
  UserGroupIcon,
  ChartBarSquareIcon
} from "@heroicons/react/24/outline";

interface Menu {
  path: string;
  submenu: any;
  title: string;
  icon: ReactElement;
  gap?: boolean;
  route: string;
}


const Menus: Menu[] = [
  {
    title: "Inicio",
    icon: <HomeIcon className="w-[25px]" />,
    gap: true,
    route: "/admin",
    path: "",
    submenu: undefined
  },
  {
    title: "Propiedades",
    icon: <HomeModernIcon className="w-[25px]" />,
    route: "/admin/propiedades",
    path: "",
    submenu: undefined
  },
  {
    title: "Ventas",
    icon: <CurrencyDollarIcon className="w-[25px]" />,
    route: "/admin/sales",
    path: "",
    submenu: undefined
  },
  {
    title: "Prospectos",
    icon: <ChartBarSquareIcon className="w-[25px] mr-2" />,
    route: "/admin/prospectos",
    path: "",
    submenu: undefined
  },
  {
    title: "Alquileres",
    icon: <DocumentTextIcon className="w-[25px]" />,
    route: "/admin/alquileres",
    path: "",
    submenu: undefined
  },
  {
    title: "Clientes",
    icon: <UsersIcon className="w-[25px]" />, 
    route: "/admin/clientes",
    path: "",
    submenu: undefined
  },
  {
    title: "Garantes",
    icon: <ClipboardDocumentIcon className="w-[25px]" />, 
    route: "/admin/garantes",
    path: "",
    submenu: undefined
  },
  {
    title: "Configuración",
    icon: <Cog6ToothIcon className="w-[25px]" />,
    route: "/admin/configuraciones",
    path: "",
    submenu: undefined
  },
  {
    title: "Usuarios",
    icon: <UserGroupIcon className="w-[25px]" />, 
    route: "/admin/usuarios",
    path: "",
    submenu: undefined
  }
];

export default Menus;
