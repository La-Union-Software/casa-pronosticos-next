'use client';

import React, { ReactElement, ReactNode, useEffect, useRef, useState } from 'react';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRightStartOnRectangleIcon, BookOpenIcon, ChevronDownIcon, HomeIcon, UserGroupIcon, BuildingOffice2Icon, CurrencyDollarIcon, Cog6ToothIcon, UsersIcon, ChartBarSquareIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import { motion, useCycle } from 'framer-motion';
import { logout } from "@/actions/auth";
import toast from 'react-hot-toast';
import AlertModal from '../AlertModal';

interface Menu {
  path: string;
  submenu: any;
  title: string;
  icon: ReactElement;
  gap?: boolean;
  subMenuItems?: any;
  route: string;
  onClick?: () => void;
}



type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
  submenu?: boolean;
  subMenuItems?: SideNavItem[];
};


type MenuItemWithSubMenuProps = {
  menu: SideNavItem;
  toggleOpen: () => void;
};

const sidebar = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 100% 0)`,
    transition: {
      type: 'spring',
      stiffness: 20,
      restDelta: 2,
    },
  }),
  closed: {
    clipPath: 'circle(0px at 100% 0)',
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 40,
    },
  },
};

interface Props {
  onItemClick?: () => void;
}

const SideBar = ({ onItemClick }: Props) => {
  const pathname = usePathname();
  const containerRef = useRef(null);
  const { height } = useDimensions(containerRef);
  const [isOpen, toggleOpen] = useCycle(false, true);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const router = useRouter();


  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }

  };

  const handleCloseAlert = async () => {
    await logout();
    router.push("/login");
    toast.success("Sesión Cerrada");
  }

  const Menus: Menu[] = [
    {
      title: "Inicio",
      icon: <BookOpenIcon className="w-[25px] mr-2" />,
      gap: true,
      route: "/admin",
      path: "",
      submenu: undefined
    },
    {
      title: "Inmuebles",
      icon: <HomeIcon className="w-[25px] mr-2" />,
      route: "/admin",
      path: "",
      submenu: true,
      subMenuItems: [
        { title: "Alquileres", path: "/admin/posts", icon: <BuildingOffice2Icon className="w-[25px] mt-2" /> },
        { title: "Propiedades", path: "/admin/rents", icon: <HomeIcon className="w-[25px] mt-2" /> },
      ],
    },
    {
      title: "Clientes",
      icon: <UsersIcon className="w-[25px] mr-2" />,
      gap: true,
      route: "/admin/clients",
      path: "",
      submenu: undefined
    },
    {
      title: "Ventas",
      icon: <CurrencyDollarIcon className="w-[25px] mr-2" />,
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
      title: "Garantes",
      icon: <ClipboardDocumentIcon className="w-[25px]" />,
      route: "/admin/garantes",
      path: "",
      submenu: undefined
    },
    {
      title: "Configuración",
      icon: <Cog6ToothIcon className="w-[25px] mr-2" />,
      route: "/admin/config",
      path: "",
      submenu: undefined
    },
    {
      title: "Salir",
      icon: <ArrowRightStartOnRectangleIcon className="w-[25px] mr-2" />,
      route: "/login",
      path: "",
      onClick: async () => { setIsAlertOpen(true) },
      submenu: undefined
    }
  ]



  return (
    <motion.nav
      initial={false}
      animate={isOpen ? "open" : "closed"}
      custom={height}
      className={`fixed inset-0 z-50 w-full lg:hidden mt-4 ${isOpen ? "" : "pointer-events-none"
        }`}
      ref={containerRef}
    >
      <motion.div
        className="absolute inset-0 right-0 w-full bg-white"
        variants={sidebar}
      />
      <motion.ul
        variants={variants}
        className="absolute grid w-full gap-3 px-10 py-16 max-h-screen overflow-y-auto"
      >
        {Menus.map((menu, index) => {
          const isLastItem = index === Menus.length - 1;

          return (
            <div key={index}>
              {menu.submenu ? (
                <MenuItemWithSubMenu menu={menu} toggleOpen={toggleOpen} />
              ) : (
                <MenuItem>
                  <Link
                    href={menu.route}
                    onClick={() => (menu.onClick ? menu.onClick() : toggleOpen())}
                    className={`flex w-full text-2xl ${menu.path === pathname ? "font-bold" : ""
                      }`}
                  >
                    {menu?.icon}
                    {menu.title}
                  </Link>
                </MenuItem>
              )}

              {!isLastItem && (
                <MenuItem className="my-3 h-px w-full bg-gray-300" />
              )}
            </div>
          );
        })}
      </motion.ul>
      <MenuToggle toggle={toggleOpen} />
      <AlertModal
        type="confirmation"
        isOpen={isAlertOpen}
        closeAlert={() => setIsAlertOpen(false)}
        title="Confirmación"
        description="¿Seguro que desea salir?"
        titleButton="Confirmar"
        onActionButton={handleCloseAlert}
      />
    </motion.nav>
  );
};

export default SideBar;

const MenuToggle = ({ toggle }: { toggle: any }) => (
  <button
    onClick={toggle}
    aria-label="Abrir menú de navegación"
    className="pointer-events-auto absolute right-4 top-[14px] z-30"
  >
    <svg width="23" height="23" viewBox="0 0 23 23">
      <Path
        variants={{
          closed: { d: 'M 2 2.5 L 20 2.5' },
          open: { d: 'M 3 16.5 L 17 2.5' },
        }}
      />
      <Path
        d="M 2 9.423 L 20 9.423"
        variants={{
          closed: { opacity: 1 },
          open: { opacity: 0 },
        }}
        transition={{ duration: 0.1 }}
      />
      <Path
        variants={{
          closed: { d: 'M 2 16.346 L 20 16.346' },
          open: { d: 'M 3 2.5 L 17 16.346' },
        }}
      />
    </svg>
  </button>
);

const Path = (props: any) => (
  <motion.path
    fill="transparent"
    strokeWidth="2"
    stroke="hsl(0, 0%, 18%)"
    strokeLinecap="round"
    {...props}
  />
);

const MenuItem = ({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) => {
  return (
    <motion.li variants={MenuItemVariants} className={className}>
      {children}
    </motion.li>
  );
};

const MenuItemWithSubMenu: React.FC<MenuItemWithSubMenuProps> = ({
  menu,
  toggleOpen,
}) => {
  const pathname = usePathname();
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  return (
    <>
      <MenuItem>
        <button
          className="flex w-full text-2xl"
          onClick={() => setSubMenuOpen(!subMenuOpen)}
        >
          <div className="flex flex-row justify-between w-full items-center">
            <span
              className={`${pathname.includes(menu.path) ? 'font-bold' : ''}`}
            >
              {menu.title}
            </span>
            <div className={`${subMenuOpen && 'rotate-180'}`}>
              <ChevronDownIcon className='w-6 text-black' />
            </div>
          </div>
        </button>
      </MenuItem>
      <div className="mt-2 ml-2 flex flex-col space-y-2">
        {subMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="ml-4"
          >
            {menu.subMenuItems?.map((subItem: any, subIdx: any) => {
              return (
                <MenuItem key={subIdx}>
                  <Link
                    href={subItem.path}
                    onClick={() => toggleOpen()}
                    className={`flex items-center ${subItem.path === pathname ? 'font-bold' : ''}`}
                  >
                    {subItem.icon} {/* Renderiza el ícono aquí */}
                    <span className="ml-2 mt-4">{subItem.title}</span> {/* Margen para separar */}
                  </Link>
                </MenuItem>
              );
            })}
          </motion.div>
        )}
      </div>
    </>
  );
};

const MenuItemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
      duration: 0.02,
    },
  },
};

const variants = {
  open: {
    transition: { staggerChildren: 0.02, delayChildren: 0.15 },
  },
  closed: {
    transition: { staggerChildren: 0.01, staggerDirection: -1 },
  },
};

const useDimensions = (ref: any) => {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      dimensions.current.width = ref.current.offsetWidth;
      dimensions.current.height = ref.current.offsetHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);

  return dimensions.current;
};
