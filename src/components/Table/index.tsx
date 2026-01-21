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
        <div className="rounded-[14px] bg-[#E4E4E4] p-2 md:pt-0">
          <table className="hidden min-w-full text-[#000000] md:table ">
          <thead className="text-left text-base text-[#595959] font-regular">
              <tr>
                <th scope="col" className="px-5 py-5 font-semibold hidden xl:flex">
                  {headers[0].name}
                </th>
                <th scope="col" className="px-5 py-5 font-regular">
                  {headers[1].name}
                </th>
                <th scope="col" className="px-5 py-5 hidden xl:flex">
                  {headers[2].name}
                </th>
                <th scope="col" className="px-5 py-5 font-regular">
                  {headers[3].name}
                </th>
                <th scope="col" className="px-5 py-5 font-regular">
                  {headers[4].name}
                </th>
                <th scope="col" className="px-5 py-5">
                  {headers[5]?.name}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white rounded-[11px]">
              {children}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}