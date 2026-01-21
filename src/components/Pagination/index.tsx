"use client";
import { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return isMobile;
};

export default function Pagination({ count, page = 1 }: any) {
  const [currentPage, setCurrentPage] = useState(page - 1);
  const isMobile = useIsMobile();
  
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const handlePageClick = (item: any) => {
    const selectedPage = item.selected;
    setCurrentPage(selectedPage);

    const params = new URLSearchParams(searchParams);
    params.set("page", (selectedPage + 1).toString());
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div>
      <ReactPaginate
        onPageChange={handlePageClick}
        forcePage={currentPage}
        breakLabel={<span className="mr-4 text-black">...</span>}
        nextLabel={
          <span className="w-4 h-4 md:h-10 md:w-10 flex items-center justify-center bg-[#FFFDF6] rounded-md">
            <ChevronRightIcon className="w-6 text-[#5C7E96]" />
          </span>
        }
        pageRangeDisplayed={isMobile ? 1 : 2}
        marginPagesDisplayed={isMobile ? 1 : 2}
        pageCount={count}
        previousLabel={
          <span className="w-4 h-4 md:h-10 md:w-10 flex items-center justify-center bg-[#FFFDF6] rounded-md mr-1 md:mr-4">
            <ChevronLeftIcon className="w-6 text-[#5C7E96]" />  
          </span>
        }
        containerClassName="flex items-center justify-center mt-8 mb-4"
        pageClassName="block border-solid text-black border-gray-template hover:bg-[#FFFDF6] hover:text-black w-10 h-10 flex items-center justify-center rounded-md mr-1 md:mr-4"
        activeClassName="bg-[#5C7E96] text-white"
      />
    </div>
  );
}