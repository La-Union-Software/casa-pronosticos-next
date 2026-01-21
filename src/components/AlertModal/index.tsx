import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  XMarkIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import Button from "../Buttons/StepButton";

type AlertType = "confirmation" | "warning" | "error" | "success";
interface Props {
  buttonFeedback?: boolean;
  isOpen: boolean;
  closeAlert: () => void;
  title: string;
  titleButton: string;
  onActionButton?: () => void;
  type: AlertType;
  description: string;
}

export default function AlertModal({
  buttonFeedback = true,
  isOpen,
  closeAlert,
  title = "Aceptar",
  titleButton = "Aceptar",
  onActionButton = () => null,
  type = "confirmation",
  description = "Lorem ipsum dolor sit amet consectetur adipisicing elit",
}: Props) {
  return (
    <>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-30" onClose={closeAlert}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="div"
                    className="flex flex-row justify-between"
                  >
                    <h3 className="text-lg font-semibold leading-6 text-gray-900">
                      {title}
                    </h3>
                    <XMarkIcon
                      onClick={closeAlert}
                      className="w-6 text-[#5C7E96] cursor-pointer"
                    />
                  </Dialog.Title>
                  <div className="mt-6 w-full flex flex-row justify-center">
                    {type === "success" && (
                      <CheckCircleIcon className="w-20 text-green-600" />
                    )}
                    {type === "confirmation" && (
                      <ExclamationCircleIcon className="w-20 text-[#5C7E96]" />
                    )}
                    {type === "error" && (
                      <XCircleIcon className="w-20 text-red-600" />
                    )}
                  </div>
                  <p className="mt-4 text-center font-bold">{description}</p>
                  {buttonFeedback && (
                    <div className=" pt-4 flex felx-row justify-end">
                      <Button
                        spacing="mr-2"
                        onClick={onActionButton}
                        title={titleButton}
                      />
                    </div>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}