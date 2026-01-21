import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function Search({placeholder = "Buscar"}) {
    return (
        <div className="relative flex">
          <label htmlFor="search" className="sr-only">
            Search
          </label>
          <input
            className="peer text-black block w-full rounded-md border border-gray-200 py-[12px] pl-10 text-sm outline-2 focus:border-indigo-500 outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-gray-500"
            placeholder={placeholder}
          />
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
        </div>
      );
}