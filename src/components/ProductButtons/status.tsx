import { CheckIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function ProductStatus({ status }: any) {
  return (
    <span
    className={`inline-flex items-center rounded-full px-2 py-1 text-xs ${status === 'pending' && "bg-red-400 text-white"} ${status === 'stock' && "bg-green-400 text-white"}` }
    >
      {status === 'pending' ? (
        <>
          En falta
          <ClockIcon className="ml-1 w-4 text-white" />
        </>
      ) : null}
      {status === 'stock' ? (
        <>
          En stock
          <CheckIcon className="ml-1 w-4 text-white" />
        </>
      ) : null}
    </span>
  );
}