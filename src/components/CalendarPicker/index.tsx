import { CalendarIcon } from "@heroicons/react/24/outline";
export default function CalendarPicker({
  id,
  onclick = () => {},
}: {
  id: number;
  onclick?: () => void;
}) {
  return (
    <>
      <button
        onClick={onclick}
        type="button"
        className="rounded-e-md border w-24 p-2 hover:bg-gray-100 flex items-center justify-center max-h-[45px]"
      >
        <span className="sr-only"></span>
        <CalendarIcon className="w-6 text-[#5C7E96]" />
      </button>
    </>
  );
}
