import Image from "next/image";
import { useRouter } from "next/navigation";
import { formatNumberWithCommas } from "@/utils/validations";
import { UpdateProduct, DeleteProduct } from "@/components/ProductButtons";
import ProductStatus from "../ProductButtons/status";

const HEADERS_ITEMS = [
  { name: "Título" },
  { name: "Descripción" },
  { name: "Categoría" },
  { name: "Provincia" },
  { name: "Fecha" },
];

export default function Table({
  headers = HEADERS_ITEMS,
  children,
}: any) {
  return (
    <div className="flow-root w-full p-3 hidden lg:block">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-primary-500 p-2 md:pt-0">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm text-white font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium">
                  {headers[0].name}
                </th>
                <th scope="col" className="px-4 py-5 font-medium hidden xl:flex">
                  {headers[1].name}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {children}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}