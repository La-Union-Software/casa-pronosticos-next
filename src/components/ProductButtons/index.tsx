import {
  PencilIcon,
  PlusIcon,
  TrashIcon,
  CalendarIcon,
  PlusCircleIcon,
  MinusCircleIcon,
  ShoppingCartIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export function CreateProduct() {
  return (
    <Link
      href="/"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Create Product</span>{" "}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
}

export function UpdateProduct({ id, onClick = ()=> null}: any) {
  return (
    <button key={id} onClick={onClick} className="rounded-md text-[#5C7E96] p-2 hover:text-black">
      <PencilIcon className="w-5" />
    </button>
  );
}

export function DeleteProduct({ id, onClick = ()=> null }: any) {
  return (
    <>
      <button key={id} onClick={onClick} className="rounded-md text-[#5C7E96] p-2 hover:bg-red-600 hover:text-white">
        <span className="sr-only">Delete</span>
        <TrashIcon className="w-5" />
      </button>
    </>
  );
}

export function ResStock({ onClick = () => null }) {
  return (
    <>
      <button
        onClick={onClick}
        className="rounded-md border p-2 hover:bg-indigo-100"
      >
        <span className="sr-only"></span>
        <MinusCircleIcon className="w-5 text-indigo-500" />
      </button>
    </>
  );
}

export function SumStock({ onClick = () => null }) {
  return (
    <>
      <button
        onClick={onClick}
        className="rounded-md border p-2 hover:bg-indigo-100"
      >
        <span className="sr-only"></span>
        <PlusCircleIcon className="w-5 text-indigo-500" />
      </button>
    </>
  );
}

export function CalendarPicker({ id, onclick = () => {} }: any) {
  return (
    <>
      <button
        onClick={onclick}
        className="rounded-e-md border p-2 hover:bg-gray-100"
      >
        <span className="sr-only"></span>
        <CalendarIcon className="w-6 text-primary-500" />
      </button>
    </>
  );
}

export function CartButton({ id, onclick = () => {} }: any) {
  return (
    <>
      <button
        onClick={onclick}
        className="rounded-e-md border p-2 hover:bg-gray-100"
      >
        <span className="sr-only"></span>
        <ShoppingCartIcon className="w-6 text-indigo-500" />
      </button>
    </>
  );
}

export function ViewButton({ id, onClick = ()=> null}: any) {
  return (
    <button key={id} onClick={onClick} className="rounded-md border text-white bg-primary-500 p-2 hover:bg-primary-200">
      <EyeIcon className="w-5" />
    </button>
  );
}