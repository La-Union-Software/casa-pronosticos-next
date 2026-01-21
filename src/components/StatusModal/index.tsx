"use client"

import { CheckCircle, XCircle, X } from "lucide-react"

interface StatusModalProps {
  isOpen: boolean
  onClose: () => void
  type: "success" | "error"
  title: string
  message: string
}

export default function StatusModal({ isOpen, onClose, type, title, message }: StatusModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-md rounded-lg bg-[#1a1a1a] p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {type === "success" ? (
              <CheckCircle className="mr-2 h-6 w-6 text-[#4ade80]" />
            ) : (
              <XCircle className="mr-2 h-6 w-6 text-red-500" />
            )}
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Cerrar">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          <p className={`text-sm ${type === "success" ? "text-gray-300" : "text-gray-300"}`}>{message}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className={`rounded-md px-4 py-2 font-medium ${
              type === "success"
                ? "bg-[#4ade80] text-black hover:bg-[#22c55e]"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}
